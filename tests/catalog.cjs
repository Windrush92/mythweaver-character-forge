module.exports = function catalog(check, rules, tables, expected, classes, stats, game) {
  const modern=require('../src/data/dnd2024/index.ts');
  const spells=require('../src/data/spellsData.ts');
  const conditions=require('../src/data/editionConditions.ts');
  const roll = (name, level, edition) => rules.calculateCharacterSpeed({characterClass:name,level,edition,raceName:'Humano'}).speedFeet;
  const catalog = (key, records) => {
    check(new Set(records.map(c=>c.id)).size,records.length,key+' IDs');
    check(records.every(r=>!!r.id && !!r.name),true,key+' names');
  };
  const subclassCount=[];
  for(const edition of ['5e','5.5e']) {
    const data=edition==='5e'?tables.WIKIDOT_CLASSES:modern.DND_2024_CLASSES;
    const ref=expected[edition];
    const pool=spells.getCompendiumForEdition(edition);
    catalog(edition+' spell index',pool);
    for (const spell of pool) check(Number.isInteger(spell.level) && spell.level>=0 && spell.level<=9 &&
       !!spell.description && !!spell.school && Array.isArray(spell.classes), true, edition+' '+spell.id);
    catalog(edition+' conditions',conditions.conditionsFor(edition));
    check(conditions.conditionsFor(edition).length,15,edition+' condition count');
    check(conditions.tacticsFor(edition).length,5,edition+' tactics count');
    catalog(edition+' classes',data);
    for(const c of data) {
      const idx=classes.findIndex(name=>c.name.startsWith(name));
      if(idx<0) continue;
      const unlock=edition==='5.5e'?3:[3,3,1,2,3,3,3,3,3,1,1,2][idx];
      check(c.hitDie,[12,8,8,8,10,8,10,10,8,6,8,6][idx],c.name+' hit die');
      check(tables.getClassSubclassLevel(c,edition),unlock,c.name+' unlock');
      check(tables.getClassSubclassLevel(c.name,edition),unlock,c.name+' name unlock');
      catalog(c.name+' subclasses',c.subclasses);
      for(const sub of c.subclasses) {
        subclassCount.push(sub.id);
        check(sub.features.length>0 && sub.features.every(f=>f.level>=1 && f.level<=20),true,sub.id+' feature levels');
        for(let level=unlock;level<=20;level++) {
          const rs=rules.generateClassResourcesForCharacter(c.name,level,stats,undefined,sub.name,edition);
          check(rs.every(r=>r.max>=0 && r.current>=0 && r.current<=r.max),true,sub.id+' resource '+level);
          check(new Set(rs.map(r=>r.id)).size,rs.length,sub.id+' resource IDs '+level);
        }
      }
      for(let n=1;n<=20;n++){
        const label=edition+' '+c.name+' '+n;
        const counts=tables.slotCounts(c.name,n,edition);
        const limits=spells.getSpellcastingLimits(c.name,n,stats,'',edition);
        const maxLevel=spells.getMaxSpellLevel(c.name,n,edition);
        check(tables.getMaxSpellLevelForClass(c.name,n,edition),maxLevel,label+' max level');
        const full=[1,2,3,9,11].includes(idx);
        if(full||idx===6||idx===7) check(Array.from({length:full?9:5},(_,j)=>counts['lvl'+(j+1)]||0).join(''),(full?ref.full:ref.half)[n-1],label+' slots');
        if(ref['spells'+idx]) check(limits.maxPrepared??limits.maxPreparedOrKnown,ref['spells'+idx][n-1],label+' prepared or known');
        if(ref['tricks'+idx]) check(limits.maxCantrips,ref['tricks'+idx][n-1],label+' cantrips');
        if(idx===0) check(roll(c.name,n,edition),n>=5?40:30,label+' speed');
        if(idx===5) check(roll(c.name,n,edition),30+ref.move[n-1],label+' speed');
      }
    }
    console.log(edition, pool.length, 'spell records checked');
  }
  console.log(subclassCount.length, 'subclasses checked for resource bounds and feature level ranges');
  catalog('races',require('../src/data/wikidotRacesData.ts').WIKIDOT_RACES);
  catalog('backgrounds',require('../src/data/wikidotBackgroundsData.ts').WIKIDOT_BACKGROUNDS);
  catalog('feats',require('../src/data/wikidotFeatsData.ts').ALL_WIKIDOT_FEATS);
  catalog('species 2024',modern.DND_2024_SPECIES);
  catalog('backgrounds 2024',modern.DND_2024_BACKGROUNDS);
  catalog('feats 2024',modern.DND_2024_FEATS);
  for(const species of modern.DND_2024_SPECIES) check(rules.calculateCharacterSpeed({raceName:species.name,edition:'5.5e'}).speedFeet,species.name==='Goliat'?35:30,species.name+' speed');
  for(const edition of ['5e','5.5e']){
    for(let n=0;n<=6;n++){
      const speed=rules.calculateCharacterSpeed({raceName:'Humano',edition, exhaustion:n}).speedFeet;
      check(speed,(edition==='5e'?[30,30,15,15,15,0,0]:[30,25,20,15,10,5,0])[n],'exhaustion '+edition+' '+n);
    }
    const slots=(list)=>rules.calculateMulticlassSpellSlots(list.map(([className,level,subclass])=>({className,level,subclass})),edition);
    check(slots([['Paladín',3],['Mago',1]]).effectiveCasterLevel,edition==='5e'?2:3,'mixed progression');
    check(slots([['Paladín',3],['Guerrero',1]]).slots.lvl1.max,3,'single caster');
    check(slots([['Brujo',3],['Mago',3]]).pactSlots,{count:2,slotLevel:2},'pact separate');
    check(slots([['Brujo',3],['Mago',3]]).slots.lvl2.max,2,'regular separate');
    check(slots([['Guerrero',4,'Caballero Sobrenatural'],['Bárbaro',1]]).slots.lvl1.max,3,'one third caster alone');
    check(rules.calculateCharacterSpeed({raceName:'Elfo',subrace:'Elfo de los Bosques',edition}).speedFeet,35,'wood elf');
  }
  const rs=rules.generateClassResourcesForCharacter('Hechicero',7,stats,undefined,undefined,'5.5e').map(r=>r.id==='res-sorcery-pts'?{...r,current:0}:r);
  const after=game.restoreResources(rs,'short',true);
  check(after.find(r=>r.id==='res-sorcery-pts').current,3,'sorcery short recovery');
  check(game.restoreResources(after,'short',true).find(r=>r.id==='res-sorcery-pts').current,3,'once until long');
};
