const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
// Use the same local compiler as the app. No network or app profile needed.
require.extensions['.ts'] = (m, file) => m._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }
}).outputText, file);
const rules = require('../src/data/characterRulesEngine.ts');
const game = require('../src/utils/playRules.ts');
const tables = require('../src/data/wikidotData.ts');
const lib = require('../src/utils/characterLibrary.ts');
const { mergeCreatorEdit } = require('../src/utils/creatorEdit.ts');
const expected = require('./progression.json');
const classes = ['Bárbaro','Bardo','Clérigo','Druida','Guerrero','Monje','Paladín','Explorador','Pícaro','Hechicero','Brujo','Mago'];
const stats = { str:16,dex:14,con:12,int:10,wis:13,cha:16 };
const sample = {id:'qa',name:'QA',class:'Bárbaro',race:'Humano',edition:'5.5e',level:4,currentHp:20,maxHp:32,tempHp:5,stats,notes:'QA',inventory:['A'],usedHitDice:2,exhaustion:1};
let checks = 0;
const errors = [];
function check(actual,want,label){
  checks++;
  try { assert.deepEqual(actual,want); } catch {errors.push([label,actual,want])}
}
for(const [edition, ref] of Object.entries(expected)) {
  const modern = edition === '5.5e';
  for(let i=0;i<20;i++) {
    const n=i+1;
    for(const name of classes) {
      const code = edition+' '+name+' '+n+' ';
      const test = (v,w,l) => check(v,w,code+l);
      const resources=rules.generateClassResourcesForCharacter(name,n,stats,undefined,undefined,edition);
      const max=id=>resources.find(r=>r.id===id)?.max??0;
      test(new Set(resources.map(r=>r.id)).size,resources.length,'IDs');
      test(resources.every(r=>r.current>=0 && r.current<=r.max),true,'bounds');
      test(rules.getProficiencyBonus(n),ref.pb[i],'PB');
      test(game.hitDiceRestored(n,edition),modern?n:Math.max(1,Math.floor(n/2)),'long');
      test(rules.getExtraAttackInfo(name,n).attacksCount,
        name==='Guerrero' && n>=11 ? (n===20?4:3) : n>=5 && ['Guerrero','Explorador','Monje','Bárbaro','Paladín'].includes(name)?2:1,'attacks');
      const full=['Bardo','Clérigo','Druida','Hechicero','Mago'].includes(name);
      if(full || ['Paladín','Explorador'].includes(name)) {
        const table=full ? tables.FULL_CASTER_SLOTS_TABLE : tables.getHalfCasterSlotsTable(edition);
        const counts=Array.from({length:full?9:5},(_,j)=>table[n]?.['lvl'+(j+1)]||0).join('');
        test(counts,(full?ref.full:ref.half)[i],'slots');
      }
      switch(name){
        case 'Bárbaro':
          test(max('res-furia'),ref.rage[i],'rage');
          test(rules.getBarbarianRageDamageBonus(n),ref.bonus[i],'damage'); break;
        case 'Bardo':
          test(rules.getBardicInspirationDie(n),'d'+(modern?ref.bard[i]:n>=15?12:n>=10?10:n>=5?8:6),'inspiration');
          test(max('res-insp'),3,'cha uses'); break;
        case 'Clérigo':
          test(max('res-canalizar-divinidad'),modern?ref.channel[i]:n<2?0:n>=18?3:n>=6?2:1,'channel'); break;
        case 'Druida':
          test(max('res-forma-salvaje'),modern?ref.wild[i]:n<2?0:n===20?999:2,'wild');
          test(rules.getDruidWildShapeLimits(n,false,edition).canFly,n>=8,'fly');
          test(rules.getDruidWildShapeLimits(n,false,edition).canSwim,n>=(modern?2:4),'swim'); break;
        case 'Guerrero':
          test(max('res-segundo-aliento'),modern?ref.wind[i]:1,'wind');
          test(max('res-oleada-accion'),n>=17?2:n>=2?1:0,'surge'); break;
        case 'Monje':
          test(rules.getMonkMartialArtsDie(n,edition),ref.monk[i],'die');
          test(max('res-puntos-ki'),ref.focus[i],'ki');
          test(rules.getMonkUnarmoredMovementBonus(n),ref.move[i],'move'); break;
        case 'Paladín':
          test(max('res-canalizar-divinidad-paladin'),modern?ref.paladin[i]:n>=3?1:0,'channel');
          test(max('res-imposicion-manos'),5*n,'hands'); break;
        case 'Explorador':
          test(max('res-enemigo-predilecto'),modern?ref.ranger[i]:0,'favored'); break;
        case 'Pícaro':
          test(rules.getRogueSneakAttackDice(n).diceStr,ref.sneak[i],'sneak');break;
        case 'Hechicero':
          test(max('res-sorcery-pts'),ref.sorcery[i],'sorcery');break;
        case 'Brujo':
          test(max('res-slots-pacto'),ref.pact[i],'pact');
          test(rules.getWarlockPactSlots(n),{slotsCount:ref.pact[i],slotLevel:ref.pactLvl[i]},'pact lvl');break;
        case 'Mago':test(rules.calculateMulticlassSpellSlots([{className:name,level:n}],edition).effectiveCasterLevel,n,'caster');break;
      }
      for (const res of resources) {
        const empty={...res,current:0};
        const partial = ['res-segundo-aliento','res-canalizar-divinidad','res-canalizar-divinidad-paladin','res-forma-salvaje','res-furia'].includes(res.id);
        if(modern && partial) test(game.restoreResources([empty],'short')[0].current,1,'short '+res.id);
        test(game.restoreResources([empty],'long')[0].current,res.max,'long '+res.id);
      }
    }
  }
}
check(game.adjustHealth(sample,-7),{...sample,currentHp:18,tempHp:0},'damage');
check(game.adjustHealth(sample,-3),{...sample,tempHp:2},'temp');
check(game.adjustHealth(sample,99),{...sample,currentHp:32},'heal');
check(game.healFromDie(1,-3,'5.5e'),1,'rest minimum');
check(game.healFromDie(1,-3,'5e'),0,'rest minimum 2014');
const projection = {...sample,notes:'generated',maxHp:99,creatorState:{characterName:'QA'},inventory:['B']};
check(mergeCreatorEdit(sample,projection,{...projection,name:'edited',creatorState:{characterName:'edited'}}),{...sample,name:'edited'},'edit');
const batch=lib.changeLibrary([],[],{kind:'import',items:[sample,sample]});
check(new Set(batch.map(c=>c.id)).size,2,'duplicates');
check(lib.changeLibrary(batch,batch,{kind:'delete',id:'qa'}).length,1,'delete only one');
check(lib.changeLibrary([sample],[],{kind:'import',items:[sample]}).length,2,'merge');
assert.throws(()=>lib.decodeLibrary('[{'));
assert.throws(()=>lib.importData([sample, {name:'bad'}]));
assert.throws(()=>lib.changeLibrary([{...sample,name:'external'}],[sample],{kind:'save',item:sample}));
require('./catalog.cjs')(check,rules,tables,expected,classes,stats,game);
console.log('480 class/level/edition combinations;',checks+3,'checks;',errors.length,'mismatches');
if(errors.length){console.log(errors.slice(0,24));process.exitCode=1}
