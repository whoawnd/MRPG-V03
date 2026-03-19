/**
 * Shadow Land - Asset Registry v2.0
 * 게임에서 사용하는 모든 이미지 에셋의 경로를 관리합니다.
 * game.js, ui.js, map.js에서 ASSETS 객체를 통해 참조하세요.
 */

const ASSETS = {
  // ── 몬스터 아이콘 ─────────────────────────────────────────────────────
  monsters: {
    // 일반
    wolf:           'images/icons/monster_wolf.png',
    ghost:          'images/icons/monster_ghost.png',
    fire_spirit:    'images/icons/monster_fire_spirit.png',
    zombie:         'images/icons/monster_zombie.png',
    eagle:          'images/icons/monster_eagle.png',
    venom_spider:   'images/icons/monster_venom_spider.png',
    blood_bat:      'images/icons/monster_blood_bat.png',
    ice_wraith:     'images/icons/monster_ice_wraith.png',
    // 엘리트
    skeleton_knight:'images/icons/monster_skeleton_knight.png',
    shadow_wraith:  'images/icons/monster_shadow_wraith.png',
    dark_treant:    'images/icons/monster_dark_treant.png',
    // 보스
    crystal_golem:  'images/icons/monster_crystal_golem.png',
    dark_dragon:    'images/icons/monster_dark_dragon.png',
    void_titan:     'images/icons/monster_void_titan.png',
  },

  // ── 기믹(이벤트) 아이콘 ───────────────────────────────────────────────
  gimmicks: {
    // 기존
    chest:        'images/icons/gimmick_chest.png',
    alchemy_pot:  'images/icons/gimmick_alchemy.png',
    altar:        'images/icons/gimmick_altar.png',
    portal:       'images/icons/gimmick_portal.png',
    passage:      'images/icons/gimmick_passage.png',
    cursed_stone: 'images/icons/gimmick_curse.png',
    // 신규
    magic_scroll: 'images/icons/gimmick_scroll.png',
    ancient_idol: 'images/icons/gimmick_idol.png',
    dark_mirror:  'images/icons/gimmick_dark_mirror.png',
    sanctuary:    'images/icons/gimmick_sanctuary.png',
    dragon_egg:   'images/icons/gimmick_dragon_egg.png',
  },

  // ── 역할 배지 아이콘 ─────────────────────────────────────────────────
  roles: {
    citizen: 'images/icons/role_citizen.png',
    tanker:  'images/icons/role_tanker.png',
    healer:  'images/icons/role_healer.png',
    mafia:   'images/icons/role_mafia.png',
    spy:     'images/icons/role_spy.png',
  },

  // ── 스탯 / 상태 아이콘 ───────────────────────────────────────────────
  stats: {
    attack:  'images/icons/stat_attack.png',
    defense: 'images/icons/stat_defense.png',
  },
  status: {
    buff:    'images/icons/status_buff.png',
    debuff:  'images/icons/status_debuff.png',
    dead:    'images/icons/status_dead.png',
    danger:  'images/icons/status_danger.png',
    victory: 'images/icons/status_victory.png',
    camera:  'images/icons/status_camera.png',
  },

  // ── 증거 카드 ─────────────────────────────────────────────────────────
  evidence: {
    card:          'images/icons/evidence_card.png',
    shadow_print:  'images/icons/evidence_card.png',
    black_dagger:  'images/icons/evidence_card.png',
    blood_letter:  'images/icons/evidence_card.png',
    dark_emblem:   'images/icons/evidence_card.png',
    spy_lens:      'images/icons/evidence_card.png',
    ghost_trace:   'images/icons/evidence_card.png',
    golden_coin:   'images/icons/evidence_card.png',
    holy_relic:    'images/icons/evidence_card.png',
    strange_map:   'images/icons/evidence_card.png',
    cursed_ring:   'images/icons/evidence_card.png',
  },

  // ── 전투 / 이펙트 ───────────────────────────────────────────────────
  effects: {
    combat_clash:  'images/effects/combat_clash.png',
    zone_warning:  'images/effects/zone_warning.png',
    zone_closure:  'images/effects/zone_closure.png',
  },

  // ── UI 배경 이미지 ──────────────────────────────────────────────────
  ui: {
    duel_bg:     'images/ui/duel_bg.png',
    gameover_bg: 'images/ui/gameover_bg.png',
    lobby_bg:    'images/ui/lobby_bg.png',
  },

  // ── 지형(terrain) 배경 이미지 ─────────────────────────────────────
  terrain: {
    // 기존 15종
    plains:         'images/terrain_plains.png',
    forest:         'images/terrain_forest.png',
    hills:          'images/terrain_hills.png',
    cave:           'images/terrain_cave.png',
    swamp:          'images/terrain_swamp.png',
    village:        'images/terrain_village.png',
    lava:           'images/terrain_lava.png',
    temple:         'images/terrain_temple.png',
    mine:           'images/terrain_mine.png',
    tundra:         'images/terrain_tundra.png',
    desert:         'images/terrain_desert.png',
    fortress:       'images/terrain_fortress.png',
    graveyard:      'images/terrain_graveyard.png',
    coast:          'images/terrain_coast.png',
    mountain:       'images/terrain_mountain.png',
    // 신규 9종
    sky_island:     'images/terrain_sky_island.png',
    bamboo_forest:  'images/terrain_bamboo_forest.png',
    ruins:          'images/terrain_ruins.png',
    ashland:        'images/terrain_ashland.png',
    haunted_marsh:  'images/terrain_haunted_marsh.png',
    crystal_cavern: 'images/terrain_crystal_cavern.png',
    blood_arena:    'images/terrain_blood_arena.png',
    abyss:          'images/terrain_abyss.png',
    dragon_lair:    'images/terrain_dragon_lair.png',
  },

  // ── 캐릭터 이미지 ─────────────────────────────────────────────────
  characters: {
    citizen: 'images/char_citizen.png',
    tanker:  'images/char_tanker.png',
    healer:  'images/char_healer.png',
    mafia:   'images/char_mafia.png',
    spy:     'images/char_spy.png',
  },
};

/**
 * 몬스터 ID로 아이콘 경로 반환
 */
function getMonsterIcon(monsterId) {
  return ASSETS.monsters[monsterId] || null;
}

/**
 * 기믹 ID로 아이콘 경로 반환
 */
function getGimmickIcon(gimmickId) {
  // 하위호환: 구버전 type 필드 대응
  const aliases = { alchemy: 'alchemy_pot', curse: 'cursed_stone' };
  const key = aliases[gimmickId] || gimmickId;
  return ASSETS.gimmicks[key] || null;
}

/**
 * 역할 이름으로 배지 아이콘 경로 반환
 */
function getRoleIcon(roleName) {
  return ASSETS.roles[roleName] || null;
}

/**
 * 역할 이름으로 캐릭터 이미지 경로 반환
 */
function getCharacterImage(roleName) {
  return ASSETS.characters[roleName] || ASSETS.characters.citizen;
}

/**
 * 지형 타입으로 배경 이미지 경로 반환
 */
function getTerrainImage(terrainType) {
  return ASSETS.terrain[terrainType] || ASSETS.terrain.plains;
}

/**
 * 몬스터 등급 배지 반환
 */
function getMonsterGrade(monster) {
  if (monster.isBoss)    return { label:'👑 보스',     color:'#e63946' };
  if (monster.isMidBoss) return { label:'💥 중간보스', color:'#ff8040' };
  if (monster.isElite)   return { label:'⭐ 엘리트',  color:'#9b5de5' };
  return null;
}

/**
 * 이미지 요소를 생성하고 에셋 경로를 src로 설정
 */
function createAssetImg(path, alt = '', className = '') {
  const img = document.createElement('img');
  img.src = path;
  img.alt = alt;
  if (className) img.className = className;
  img.onerror = () => { img.style.display = 'none'; };
  return img;
}

// 전역 노출
window.ASSETS = ASSETS;
window.getMonsterIcon = getMonsterIcon;
window.getGimmickIcon = getGimmickIcon;
window.getRoleIcon = getRoleIcon;
window.getCharacterImage = getCharacterImage;
window.getTerrainImage = getTerrainImage;
window.getMonsterGrade = getMonsterGrade;
window.createAssetImg = createAssetImg;
window.getEvidenceIcon = getEvidenceIcon;

/**
 * 증거카드 ID로 아이콘 경로 반환
 */
function getEvidenceIcon(cardId) {
  return ASSETS.evidence[cardId] || ASSETS.evidence.card || null;
}
