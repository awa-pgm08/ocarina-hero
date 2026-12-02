import type { ThreadIcon } from './thread-icons';
import type { DemoTrack, TrackSummary } from '../core/demo';
import { rateDifficulty, type Difficulty, type DifficultyLevel } from '../core/difficulty';
import type { Note } from '../core/ir';
import { matchesSearch, normalizeSearch } from '../core/search-text';
import { prepareMelody } from '../core/prepare';

export type SongCategory = 'All' | 'Games' | 'Anime' | 'Film' | 'Pop' | 'Classics' | 'Other';
type EntryCategory = Exclude<SongCategory, 'All'>;

export interface SongbookEntry {
  /** Listing data; the notes arrive through the track loader unless the track is an inline demo. */
  track: DemoTrack | TrackSummary;
  id: string;
  title: string;
  /** The track title's Japanese form, shown instead of `title` in the Japanese UI. */
  titleJa?: string;
  /** The track subtitle's Japanese form. */
  subtitleJa?: string;
  universe: string;
  categories: readonly EntryCategory[];
  icon: ThreadIcon;
  /** The universe's own mark; `icon` may vary per song. */
  universeIcon: ThreadIcon;
  version?: string;
  artist?: string;
  aliases: readonly string[];
  /** Rated on the arrangement the lesson opens with: bends on, ornaments kept. */
  difficulty: Difficulty;
}

type Metadata = Omit<SongbookEntry, 'track' | 'id' | 'difficulty'>;
const metadata = new Map<string, Metadata>();

function group(universe: string, categories: readonly EntryCategory[], icon: ThreadIcon,
  songs: readonly (readonly [id: string, title: string, extra?: Partial<Pick<Metadata, 'version' | 'artist' | 'aliases' | 'icon' | 'titleJa'>>])[]): void {
  for (const [id, title, extra] of songs) {
    metadata.set(id, { universe, categories, icon, universeIcon: icon, title, aliases: [], ...extra });
  }
}

// Display rules: `title` is the song name only; the card shows `universe · version`.
// `artist` is displayed only in the generic Pop and Classics collections; composers of a
// franchise are kept searchable as aliases instead.

// Games
group('The Legend of Zelda', ['Games'], 'triforce', [
  ['lullaby-game', 'Zelda’s Lullaby', { titleJa: 'ゼルダの子守唄', version: 'Complete, adapted', aliases: ['Lullaby'] }],
  ['lullaby-trigger', 'Zelda’s Lullaby', { titleJa: 'ゼルダの子守唄', version: 'Ocarina of Time', aliases: ['Lullaby'] }],
  ['catalogue-gerudo-valley', 'Gerudo Valley', { titleJa: 'ゲルドの谷' }],
  ['catalogue-fairy-fountain', 'Great Fairy Fountain', { titleJa: '大妖精の泉' }],
  ['catalogue-zelda-secret-discovered', 'Secret Discovered', { titleJa: 'ひみつ発見', version: 'A Link to the Past', aliases: ['Found Secret', 'Secret Sound', 'Koji Kondo'] }],
  ['catalogue-ww-title-theme', 'Title Theme', { titleJa: 'タイトルテーマ', version: 'The Wind Waker', aliases: ['Kenta Nagata', 'Wind Waker Title'] }],
  ['catalogue-mm-clock-town-day1', 'Clock Town', { titleJa: 'クロックタウン', version: 'Majora’s Mask', aliases: ['Clock Town Day 1', 'Koji Kondo', 'First Day', 'Clock Town, First Day'] }],
  ['catalogue-alttp-kakariko-village', 'Kakariko Village', { titleJa: 'カカリコ村', version: 'A Link to the Past', aliases: ['Koji Kondo'] }],
  ['catalogue-oot-bolero-of-fire', 'Bolero of Fire', { titleJa: '炎のボレロ', version: 'Ocarina of Time', aliases: ['Koji Kondo', 'Warp song'] }],
  ['catalogue-oot-minuet-of-forest', 'Minuet of Forest', { titleJa: '森のメヌエット', version: 'Ocarina of Time', aliases: ['Koji Kondo', 'Warp song'] }],
  ['catalogue-oot-song-of-time', 'Song of Time', { titleJa: '時の歌', version: 'Ocarina of Time', aliases: ['Koji Kondo', 'Temple of Time'] }],
  ['catalogue-oot-eponas-song', 'Epona’s Song', { titleJa: 'エポナの歌', version: 'Ocarina of Time', aliases: ['Koji Kondo', 'Lon Lon Ranch'] }],
  ['catalogue-oot-sarias-song', 'Saria’s Song', { titleJa: 'サリアの歌', version: 'Ocarina of Time', aliases: ['Koji Kondo', 'Lost Woods'] }],
  ['catalogue-oot-song-of-storms', 'Song of Storms', { titleJa: '嵐の歌', version: 'Ocarina of Time', aliases: ['Koji Kondo', 'Windmill Hut'] }],
  ['catalogue-oot-serenade-of-water', 'Serenade of Water', { titleJa: '水のセレナーデ', version: 'Ocarina of Time', aliases: ['Koji Kondo', 'Warp song'] }],
  ['catalogue-oot-nocturne-of-shadow', 'Nocturne of Shadow', { titleJa: '闇のノクターン', version: 'Ocarina of Time', aliases: ['Koji Kondo', 'Warp song'] }],
  ['catalogue-mm-elegy-of-emptiness', 'Elegy of Emptiness', { titleJa: '虚無のエレジー', version: 'Majora’s Mask', aliases: ['Koji Kondo'] }],
  ['catalogue-ss-ballad-of-the-goddess', 'Ballad of the Goddess', { titleJa: '女神のバラッド', version: 'Skyward Sword', aliases: ['Hajime Wakai', 'Takeshi Hama'] }],
  ['catalogue-oot-kokiri-forest', 'Kokiri Forest', { titleJa: 'コキリの森', version: 'Ocarina of Time', aliases: ['Koji Kondo', 'Kokiri Forest Theme'] }],
  ['catalogue-zelda-alttp-hyrule-castle', 'Hyrule Castle', { titleJa: 'ハイラル城', version: 'A Link to the Past', aliases: ['Koji Kondo', 'Hyrule Castle Theme', 'Castle Theme', 'Nintendo'] }],
  ['catalogue-zelda-song-of-healing', 'Song of Healing', { titleJa: 'いやしの歌', version: 'Majora’s Mask', aliases: ['Koji Kondo', 'Healing song', 'Iyashi no Uta', 'Happy Mask Salesman'] }],
]);
group('Pokémon', ['Games'], 'pokeball', [
  ['catalogue-pokemon-route1', 'Route 1', { titleJa: '1番道路' }],
  ['catalogue-pallet-town', 'Pallet Town', { titleJa: 'マサラタウン' }],
  ['catalogue-lavender-town', 'Lavender Town', { titleJa: 'シオンタウン' }],
  ['littleroot', 'Littleroot Town', { titleJa: 'ミシロタウン' }],
  ['catalogue-pokemon-caught', 'Wild Pokémon Caught', { titleJa: '野生ポケモンを捕まえた！', version: 'Red / Blue / Yellow', aliases: ['Capture fanfare'] }],
  ['catalogue-pokemon-gym-victory', 'Gym Battle Victory', { titleJa: 'ジム戦勝利', version: 'Gold / Silver' }],
  ['catalogue-pokemon-rby-bicycle', 'Cycling', { titleJa: 'じてんしゃ', version: 'Red / Blue / Yellow', aliases: ['Bicycle', 'Bike Riding', 'Junichi Masuda'] }],
  ['catalogue-pokemon-rby-celadon-city', 'Celadon City', { titleJa: 'タマムシシティ', version: 'Red / Blue / Yellow', aliases: ['Junichi Masuda'] }],
  ['catalogue-pokemon-rby-trainer-battle', 'Trainer Battle', { titleJa: 'トレーナー戦', version: 'Red / Blue / Yellow', aliases: ['Junichi Masuda', 'Pokémon Red and Blue', 'Battle theme'] }],
  ['catalogue-pokemon-rby-mt-moon', 'Mt. Moon', { titleJa: 'おつきみやま', version: 'Red / Blue / Yellow', aliases: ['Junichi Masuda', 'Mt Moon', 'Pokémon Red and Blue'] }],
  ['catalogue-pokemon-poke-flute', 'Poké Flute', { titleJa: 'ポケモンのふえ', version: 'FireRed / LeafGreen', aliases: ['Poke Flute', 'Pokeflute', 'Snorlax', 'Game Freak'] }],
  ['catalogue-pokemon-healing-jingle', 'Pokémon Healed', { titleJa: '回復ジングル', version: 'Red / Blue / Yellow', aliases: ['Healing jingle', 'Pokémon Center healing', 'Healing song', 'Heal'] }],
  ['catalogue-pokemon-center-hgss-lead', 'Pokémon Center', { titleJa: 'ポケモンセンター', version: 'HeartGold / SoulSilver', aliases: ['Pokemon Center', 'Poké Center', 'Healing', 'Junichi Masuda', 'Go Ichinose'] }],
  ['catalogue-pokemon-jigglypuff-song', 'Jigglypuff’s Song', { titleJa: 'プリンの歌', version: 'FireRed / LeafGreen', aliases: ['Jigglypuff Lullaby', 'Jigglypuff', 'Sleep song', 'Game Freak'] }],
  ['catalogue-pokemon-petalburg-city-rse', 'Petalburg City', { titleJa: 'トウカシティ', version: 'Ruby / Sapphire / Emerald', aliases: ['Morikazu Aoki', 'Go Ichinose', 'Junichi Masuda'] }],
  ['catalogue-pokemon-dewford-town-rse', 'Dewford Town', { titleJa: 'ムロタウン', version: 'Ruby / Sapphire / Emerald', aliases: ['Go Ichinose', 'Morikazu Aoki', 'Junichi Masuda'] }],
  ['catalogue-pokemon-rby-vermilion-city', 'Vermilion City', { titleJa: 'クチバシティ', version: 'Red / Blue / Yellow', aliases: ['Vermillion City', 'Junichi Masuda'] }],
  ['catalogue-pokemon-rse-route-101', 'Route 101', { titleJa: '101番道路', version: 'Ruby / Sapphire / Emerald', aliases: ['Route 102', 'Route 103', 'Go Ichinose', 'Morikazu Aoki', 'Junichi Masuda'] }],
  ['catalogue-pokemon-rby-gym-leader-battle', 'Gym Leader Battle', { titleJa: 'ジムリーダー戦', version: 'Red / Blue / Yellow', aliases: ['Gym Leader', 'Elite Four', 'Junichi Masuda', 'Pokémon Red and Blue'] }],
  ['catalogue-pokemon-gsc-new-bark-town', 'New Bark Town', { titleJa: 'ワカバタウン', version: 'Gold / Silver / Crystal', aliases: ['Johto', 'Junichi Masuda'] }],
  ['catalogue-pokemon-rby-cerulean-city', 'Cerulean City', { titleJa: 'ハナダシティ', version: 'Red / Blue / Yellow', aliases: ['Fuchsia City', 'Junichi Masuda'] }],
  ['catalogue-pokemon-dp-lake', 'Lake', { titleJa: '湖', version: 'Diamond / Pearl', aliases: ['Lake Verity', 'Lake Valor', 'Lake Acuity', 'Go Ichinose'] }],
]);
group('Pokémon', ['Anime', 'Film'], 'pokeball', [
  ['catalogue-lugias-song', 'Lugia’s Song', { titleJa: 'ルギアの歌', version: 'Pokémon the Movie 2000', aliases: ['Lugias Song', 'Lugia', 'Pokémon 2000', 'The Power of One'] }],
]);
group('Undertale', ['Games'], 'heart', [
  ['catalogue-megalovania', 'Megalovania', { titleJa: 'メガロバニア' }],
  ['catalogue-once-upon-a-time', 'Once Upon a Time', { titleJa: 'むかしむかし' }],
  ['catalogue-fallen-down', 'Fallen Down', { titleJa: 'フォールン・ダウン' }],
  ['catalogue-undertale-hopes-and-dreams', 'Hopes and Dreams', { titleJa: '希望と夢', aliases: ['Toby Fox'] }],
]);
group('Tetris', ['Games'], 'tetromino', [['catalogue-tetris', 'Music A', { titleJa: 'ミュージックA', aliases: ['Korobeiniki'] }]]);
group('Sonic', ['Games'], 'ring', [
  ['catalogue-green-hill', 'Green Hill Zone', { titleJa: 'グリーンヒルゾーン', version: 'Sonic the Hedgehog' }],
  ['catalogue-sonic-extra-life', 'Extra Life', { titleJa: 'エクストラライフ', version: 'Sonic the Hedgehog', aliases: ['1UP'] }],
  ['catalogue-sonic3-act-complete', 'Act Complete', { titleJa: 'アクトクリア', version: 'Sonic the Hedgehog 3' }],
  ['catalogue-sonic2-emerald-hill', 'Emerald Hill Zone', { titleJa: 'エメラルドヒルゾーン', version: 'Sonic the Hedgehog 2', aliases: ['Masato Nakamura'] }],
  ['catalogue-sonic1-marble-zone', 'Marble Zone', { titleJa: 'マーブルゾーン', version: 'Sonic the Hedgehog', aliases: ['Masato Nakamura', 'Marble Zone Act 1'] }],
  ['catalogue-sonic1-scrap-brain-zone', 'Scrap Brain Zone', { titleJa: 'スクラップブレインゾーン', version: 'Sonic the Hedgehog', aliases: ['Masato Nakamura', 'Scrap Brain Zone Act 1'] }],
  ['catalogue-sonic-casino-night-zone', 'Casino Night Zone', { titleJa: 'カジノナイトゾーン', version: 'Sonic the Hedgehog 2', aliases: ['Masato Nakamura', 'Casino Night'] }],
  ['catalogue-sonic-spring-yard-zone', 'Spring Yard Zone', { titleJa: 'スプリングヤードゾーン', version: 'Sonic the Hedgehog', aliases: ['Masato Nakamura', 'Spring Yard'] }],
]);
group('Super Mario', ['Games'], 'mushroom', [
  ['catalogue-dire-dire-docks', 'Dire, Dire Docks', { titleJa: 'ダイア・ダイア・ドックス', version: 'Super Mario 64' }],
  ['catalogue-smb-world-clear', 'Castle Clear', { titleJa: '城クリア', version: 'Super Mario Bros.', aliases: ['World Clear'] }],
  ['catalogue-smb-game-over', 'Game Over', { titleJa: 'ゲームオーバー', version: 'Super Mario Bros.' }],
  ['catalogue-smw-overworld', 'Overworld', { titleJa: '地上テーマ', version: 'Super Mario World', aliases: ['Koji Kondo'] }],
  ['catalogue-sm64-select-a-file', 'Select a File', { titleJa: 'ファイルセレクト', version: 'Super Mario 64', aliases: ['Koji Kondo', 'File Select', 'SM64'] }],
  ['catalogue-smario-64-bob-omb-battlefield', 'Bob-omb Battlefield', { titleJa: 'ボムへいのせんじょう', version: 'Super Mario 64', aliases: ['Koji Kondo', 'SM64', 'Course 1', 'Super Mario 64 Main Theme'] }],
]);
group('Super Mario', ['Film', 'Games'], 'mushroom', [
  ['catalogue-mario-movie-peaches', 'Peaches', { titleJa: 'ピーチズ', version: 'The Super Mario Bros. Movie', aliases: ['Jack Black', 'Bowser'] }],
]);
group('Metroid', ['Games'], 'gamepad', [['catalogue-super-metroid-item', 'Item Acquisition', { titleJa: 'アイテム取得', version: 'Super Metroid' }]]);
group('Donkey Kong Country', ['Games'], 'gamepad', [
  ['catalogue-dkc-bonus-win', 'Bonus Win', { titleJa: 'ボーナス・ウィン', aliases: ['Boss Defeated', 'Bonus Victory'] }],
  ['catalogue-donkey-kong-country-main-theme', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Donkey Kong Country Theme', 'Theme Song', 'David Wise', 'Rare'] }],
]);
group('Final Fantasy VII', ['Games'], 'meteor', [
  ['catalogue-ff7-victory', 'Victory Fanfare', { titleJa: '勝利のファンファーレ', aliases: ['FF7'] }],
  ['catalogue-ff7-main-theme', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Nobuo Uematsu', 'Main Theme of Final Fantasy VII', 'FF7', 'World Map'] }],
  ['catalogue-ff7-fighting', 'Fighting', { titleJa: '闘う者達', aliases: ['Nobuo Uematsu', 'Battle Theme', 'Standard Battle', 'FF7'] }],
]);
group('Chrono Trigger', ['Games'], 'clock', [
  ['catalogue-wind-scene', 'Wind Scene', { titleJa: '風の憧憬' }],
  ['catalogue-chrono-trigger-main-theme', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Chrono Trigger Theme', 'Opening Theme', 'Yasunori Mitsuda'] }],
  ['catalogue-chrono-cross-scars-of-time', 'Scars of Time', { titleJa: '時の傷痕', version: 'Chrono Cross', aliases: ['Yasunori Mitsuda', 'Chrono Cross ~Scars Left by Time~', 'Scars Left by Time', 'Chrono Cross'] }],
]);
group('Fire Emblem', ['Games'], 'gamepad', [
  ['catalogue-fire-emblem-theme', 'Main Theme', { titleJa: 'メインテーマ', version: 'Series theme', aliases: ['Fire Emblem Theme', 'Yuka Tsujiyoko', 'Fire Emblem Main Theme'] }],
]);
group('Minecraft', ['Games'], 'grassBlock', [
  ['catalogue-wet-hands', 'Wet Hands', { titleJa: 'ウェット・ハンズ', aliases: ['C418'] }],
  ['catalogue-sweden', 'Sweden', { titleJa: 'スウェーデン', aliases: ['C418'] }],
]);
group('Minecraft', ['Film', 'Games'], 'grassBlock', [
  ['catalogue-steves-lava-chicken', 'Steve’s Lava Chicken', { titleJa: 'スティーブズ・ラバ・チキン', version: 'A Minecraft Movie', aliases: ['Steve\'s Lava Chicken', 'Lava Chicken', 'Jack Black', 'Minecraft Movie'] }],
]);
group('Wii', ['Games'], 'remote', [['catalogue-mii-channel', 'Mii Channel', { titleJa: 'Miiチャンネル' }]]);
group('EarthBound', ['Games'], 'gamepad', [
  ['catalogue-earthbound-eight-melodies', 'Eight Melodies', { titleJa: 'エイトメロディーズ', aliases: ['Mother 2', 'Keiichi Suzuki', 'Hirokazu Tanaka'] }],
  ['catalogue-earthbound-onett', 'Onett', { titleJa: 'オネット', aliases: ['Mother 2', 'Onett Theme', 'Keiichi Suzuki', 'Hirokazu Tanaka'] }],
]);
group('Castlevania', ['Games'], 'gamepad', [
  ['catalogue-castlevania-ii-bloody-tears', 'Bloody Tears', { titleJa: 'ブラッディ・ティアーズ', version: 'Castlevania II: Simon’s Quest', aliases: ['Kenichi Matsubara'] }],
  ['catalogue-castlevania-3-beginning', 'Beginning', { titleJa: 'ビギニング', version: 'Castlevania III: Dracula’s Curse', aliases: ['Akumajō Densetsu', 'Stage 1', 'Konami'] }],
]);
group('Kirby', ['Games'], 'gamepad', [
  ['catalogue-kirby-butter-building', 'Butter Building', { titleJa: 'バタービルディング', version: 'Kirby’s Adventure', aliases: ['Hirokazu Ando'] }],
  ['catalogue-kirby-king-dededes-theme', 'King Dedede’s Theme', { titleJa: 'デデデ大王のテーマ', version: 'Kirby Super Star', aliases: ['King Dedede\'s Theme', 'Dedede', 'King Dedede', 'Kirby Super Star Ultra'] }],
]);
group('Professor Layton', ['Games'], 'gamepad', [
  ['catalogue-layton-theme', 'Professor Layton’s Theme', { titleJa: 'レイトン教授のテーマ', version: 'Professor Layton and the Curious Village', aliases: ['Tomohito Nishiura', 'Layton’s Theme'] }],
]);
group('The Elder Scrolls', ['Games'], 'gamepad', [
  ['catalogue-morrowind-nerevar-rising', 'Nerevar Rising', { titleJa: 'ネレヴァル・ライジング', version: 'Morrowind', aliases: ['Jeremy Soule', 'Call of Magic', 'Main Theme', 'The Elder Scrolls III: Morrowind', 'Morrowind Theme'] }],
  ['catalogue-oblivion-reign-of-the-septims', 'Reign of the Septims', { titleJa: 'レイン・オブ・ザ・セプティムズ', version: 'Oblivion', aliases: ['Jeremy Soule', 'Main Theme', 'The Elder Scrolls IV: Oblivion', 'Oblivion Theme'] }],
  ['catalogue-skyrim-dragonborn', 'Dragonborn', { titleJa: 'ドラゴンボーン', version: 'Skyrim', aliases: ['Dovahkiin', 'Jeremy Soule', 'Skyrim Main Theme'] }],
]);
group('Bubble Bobble', ['Games'], 'gamepad', [
  ['catalogue-bubble-bobble-main-stage-theme', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Main Stage Theme', 'Stage Theme', 'Tadashi Kimijima', 'Taito'] }],
]);
group('Street Fighter', ['Games'], 'gamepad', [
  ['catalogue-sf2-kens-theme', 'Ken’s Theme', { titleJa: 'ケンのテーマ', version: 'Street Fighter II', aliases: ['Ken\'s Theme', 'Ken Stage', 'Yoko Shimomura', 'Capcom'] }],
  ['catalogue-sf2-ryus-theme', 'Ryu’s Theme', { titleJa: 'リュウのテーマ', version: 'Street Fighter II', aliases: ['Ryu\'s Theme', 'Ryu Stage', 'Yoko Shimomura', 'Capcom'] }],
]);
group('F-Zero', ['Games'], 'gamepad', [
  ['catalogue-fzero-mute-city', 'Mute City', { titleJa: 'ミュートシティ', aliases: ['Yumiko Kanki', 'F-Zero X', 'F-Zero GP Legend'] }],
]);
group('Mega Man', ['Games'], 'gamepad', [
  ['catalogue-mm2-wood-man-stage', 'Wood Man Stage', { titleJa: 'ウッドマンステージ', version: 'Mega Man 2', aliases: ['Woodman', 'Takashi Tateishi', 'Capcom'] }],
  ['catalogue-mega-man-3-spark-man', 'Spark Man Stage', { titleJa: 'スパークマンステージ', version: 'Mega Man 3', aliases: ['Spark Man', 'Rockman 3', 'Capcom'] }],
  ['catalogue-mega-man-3-snake-man', 'Snake Man Stage', { titleJa: 'スネークマンステージ', version: 'Mega Man 3', aliases: ['Snake Man', 'Rockman 3', 'Capcom'] }],
]);
group('Kid Icarus', ['Games'], 'gamepad', [
  ['catalogue-kid-icarus-underworld', 'Underworld', { titleJa: '冥界', aliases: ['Stage 1 Underworld', 'Hirokazu Tanaka', 'Nintendo'] }],
]);
group('Kingdom Hearts', ['Games'], 'gamepad', [
  ['catalogue-kh-traverse-town', 'Traverse Town', { titleJa: 'トラヴァースタウン', aliases: ['Yoko Shimomura', 'Square'] }],
]);
group('Doom', ['Games'], 'gamepad', [
  ['catalogue-doom-at-dooms-gate', 'At Doom’s Gate', { titleJa: 'アット・ドゥームズ・ゲート', aliases: ['At Doom\'s Gate', 'E1M1', 'Bobby Prince', 'id Software'] }],
]);
group('Super Smash Bros.', ['Games'], 'gamepad', [
  ['catalogue-smash-melee-menu', 'Menu', { titleJa: 'メニュー', version: 'Super Smash Bros. Melee', aliases: ['Main Menu', 'Melee Menu', 'SSBM', 'Nintendo'] }],
  ['catalogue-smash-ultimate-lifelight', 'Lifelight', { titleJa: 'ライフライト', version: 'Super Smash Bros. Ultimate', aliases: ['Smash Ultimate main theme', 'Super Smash Bros. Ultimate theme', 'Hideki Sakamoto', 'Nintendo'] }],
]);
group('Star Fox', ['Games'], 'gamepad', [
  ['catalogue-star-fox-64-corneria', 'Corneria', { titleJa: 'コーネリア', version: 'Star Fox 64', aliases: ['Corneria theme', 'Starfox 64', 'Lylat Wars', 'Hajime Wakai', 'Koji Kondo', 'Nintendo'] }],
]);
group('Animal Crossing', ['Games'], 'gamepad', [
  ['catalogue-animal-crossing-8-am', '8:00 AM', { titleJa: '午前8時', aliases: ['Hourly Music', '8 AM', 'Kazumi Totaka', 'Nintendo'] }],
]);
group('Excitebike', ['Games'], 'gamepad', [
  ['catalogue-excitebike-title-theme', 'Title Theme', { titleJa: 'タイトルテーマ', aliases: ['Title Screen', 'Nintendo'] }],
]);
group('Cave Story', ['Games'], 'gamepad', [
  ['catalogue-cave-story-main-theme', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Cave Story', 'Daisuke Amaya', 'Pixel', 'Studio Pixel'] }],
]);

group('Hollow Knight', ['Games'], 'gamepad', [
  ['catalogue-hollow-knight-queens-gardens', 'Queen’s Gardens', { titleJa: '女王の庭', version: 'Hollow Knight', aliases: ['Queen\'s Gardens', 'Christopher Larkin'] }],
  ['catalogue-hollow-knight-greenpath', 'Greenpath', { titleJa: '緑の道', version: 'Hollow Knight', aliases: ['Christopher Larkin', 'Green Path'] }],
  ['catalogue-hollow-knight-bonebottom', 'Bonebottom', { titleJa: 'ボーンボトム', version: 'Silksong', aliases: ['Bone Bottom', 'Christopher Larkin'] }],
]);
group('Deltarune', ['Games'], 'gamepad', [
  ['catalogue-deltarune-dark-sanctuary', 'Dark Sanctuary', { titleJa: '暗黒の聖域', version: 'Chapters 3 and 4', aliases: ['Toby Fox'] }],
]);
group('Plants vs. Zombies', ['Games'], 'gamepad', [
  ['catalogue-pvz-zombies-on-your-lawn', 'Zombies on Your Lawn', { titleJa: 'ゾンビ・オン・ユア・ローン', version: 'Plants vs. Zombies', aliases: ['Laura Shigihara', 'There\'s a Zombie on Your Lawn'] }],
]);
group('Stardew Valley', ['Games'], 'gamepad', [
  ['catalogue-stardew-valley-overture', 'Overture', { titleJa: '序曲', version: 'Stardew Valley', aliases: ['Stardew Valley Overture', 'ConcernedApe', 'Main Theme', 'Title Theme'] }],
]);
group('Clair Obscur: Expedition 33', ['Games'], 'gamepad', [
  ['catalogue-clair-obscur-lumiere', 'Lumière', { titleJa: 'リュミエール', version: 'Verse and pre-chorus', aliases: ['Lumiere', 'Lorien Testard', 'Main theme', 'Expedition 33'] }],
  ['catalogue-clair-obscur-alicia', 'Alicia', { titleJa: 'アリシア', version: 'Chorus', aliases: ['Lorien Testard', 'Expedition 33'] }],
  ['catalogue-clair-obscur-une-vie-a-taimer', 'Une vie à t’aimer', { titleJa: '愛する人生', version: 'Verse', aliases: ['Une vie à t\'aimer', 'Une vie a t\'aimer', 'Lorien Testard', 'Expedition 33'] }],
]);
group('Grand Theft Auto', ['Games'], 'gamepad', [
  ['catalogue-gta-san-andreas-theme', 'Main Theme', { titleJa: 'メインテーマ', version: 'Grand Theft Auto: San Andreas', aliases: ['Theme from San Andreas', 'GTA San Andreas theme', 'GTA SA', 'Michael Hunter'] }],
  ['catalogue-gta-iv-soviet-connection', 'Soviet Connection', { titleJa: 'ソビエト・コネクション', version: 'Grand Theft Auto IV', aliases: ['GTA IV theme', 'GTA 4 theme', 'Theme from GTA IV', 'Michael Hunter'] }],
  ['catalogue-gta-vi-flower-in-a-hurricane', 'Flower In A Hurricane', { titleJa: 'フラワー・イン・ア・ハリケーン', version: 'Grand Theft Auto VI', aliases: ['Justice', 'Tame Impala', 'SZA', 'King Gizzard & the Lizard Wizard', 'GTA VI theme', 'GTA 6 theme', 'GTA 6 trailer song'] }],
  ['catalogue-gta-vi-love-is-a-long-road', 'Love Is A Long Road', { titleJa: 'ラヴ・イズ・ア・ロング・ロード', version: 'Grand Theft Auto VI', aliases: ['Tom Petty', 'Full Moon Fever', 'GTA VI trailer', 'GTA 6 trailer song', 'GTA 6 trailer 1'] }],
]);
// Anime
group('Naruto', ['Anime'], 'konohaLeaf', [
  ['catalogue-naruto', 'Sadness and Sorrow', { titleJa: '悲しみと哀しみ' }],
  ['catalogue-blue-bird', 'Blue Bird', { titleJa: 'ブルーバード', version: 'Shippuden', aliases: ['Ikimono-gakari'] }],
  ['catalogue-naruto-hokage-funeral', 'Grief and Sorrow', { titleJa: '悲しみと悲哀', aliases: ['Toshio Masuda', 'Hokage’s Funeral', 'Hokages Funeral', 'Ai to Shū', '哀と愁'] }],
  ['catalogue-naruto-raising-fighting-spirit', 'The Raising Fighting Spirit', { titleJa: '闘志', aliases: ['Toshio Masuda', 'The Rising Fighting Spirit', 'Raising Fighting Spirit', 'Wakiagaru Tōshi', '湧き上がる闘志'] }],
  ['catalogue-naruto-go', 'GO!!!', { titleJa: 'GO!!!', version: 'Opening 4', aliases: ['FLOW', 'Go', 'Naruto opening 4', 'GO!!! FLOW'] }],
  ['catalogue-naruto-main-theme', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Naruto Main Theme', 'Toshio Masuda', 'Naruto Theme'] }],
  ['catalogue-naruto-man-of-the-world', 'Man of the World', { titleJa: 'マン・オブ・ザ・ワールド', version: 'Shippuden', aliases: ['Utsusemi', 'Yasuharu Takanashi', 'Naruto Shippuden OST'] }],
  ['catalogue-naruto-afternoon-of-konoha', 'Afternoon of Konoha', { titleJa: '木ノ葉の午後', aliases: ['Toshio Masuda', 'Konoha no Gogo', '木ノ葉の午後'] }],
  ['catalogue-naruto-samidare', 'Samidare', { titleJa: '五月雨', version: 'Shippuden', aliases: ['Early Summer Rain', 'Yasuharu Takanashi', '五月雨'] }],
  ['catalogue-naruto-loneliness', 'Loneliness', { titleJa: 'ロンリネス', aliases: ['Kodoku', '孤独', 'Toshio Masuda'] }],
  ['catalogue-naruto-silhouette', 'Silhouette', { titleJa: 'シルエット', version: 'Shippuden opening 16', aliases: ['KANA-BOON'] }],
  ['catalogue-naruto-kanashimi-wo-yasashisa-ni', 'Kanashimi wo Yasashisa ni', { titleJa: '悲しみをやさしさに', version: 'Opening 3', aliases: ['little by little', 'Turning Sadness Into Kindness', '悲しみをやさしさに'] }],
]);
group('Neon Genesis Evangelion', ['Anime'], 'unit', [['catalogue-evangelion', 'A Cruel Angel’s Thesis', { titleJa: '残酷な天使のテーゼ', aliases: ['Evangelion'] }]]);
group('Elfen Lied', ['Anime'], 'lily', [['catalogue-lilium', 'Lilium', { titleJa: 'リリウム' }]]);
group('Death Note', ['Anime'], 'notebook', [['catalogue-l-theme', 'L’s Theme', { titleJa: 'Lのテーマ' }]]);
group('Fairy Tail', ['Anime'], 'anime', [['catalogue-fairy-tail-main-theme', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['FAIRY TAIL メインテーマ', 'Yasuharu Takanashi'] }]]);
group('Sailor Moon', ['Anime'], 'moon', [['catalogue-moonlight', 'Moonlight Densetsu', { titleJa: 'ムーンライト伝説' }]]);
group('Dragon Ball Z', ['Anime'], 'dragonball', [['catalogue-tapion', 'Tapion’s Theme', { titleJa: 'タピオンのテーマ' }]]);
group('Attack on Titan', ['Anime'], 'wingsOfFreedom', [['catalogue-shinzou', 'Shinzou wo Sasageyo!', { titleJa: '心臓を捧げよ！' }]]);
group('Jujutsu Kaisen', ['Anime'], 'anime', [['catalogue-aizo', 'AIZO', { titleJa: 'AIZO', version: 'Culling Game opening', aliases: ['King Gnu'] }]]);
group('Dandadan', ['Anime'], 'anime', [['catalogue-kakumei-douchuu', 'Kakumei Douchuu', { titleJa: '革命道中', version: 'Season 2 opening', aliases: ['On The Way', 'AiNA THE END'] }]]);
group('Chainsaw Man', ['Anime', 'Film'], 'anime', [['catalogue-iris-out', 'IRIS OUT', { titleJa: 'IRIS OUT', version: 'The Movie: Reze Arc', aliases: ['Kenshi Yonezu'] }]]);
group('Orb: On the Movements of the Earth', ['Anime'], 'anime', [['catalogue-kaiju', 'Kaiju', { titleJa: '怪獣', version: 'Opening', aliases: ['Sakanaction', 'Chi'] }]]);
group('Detective Conan', ['Anime'], 'anime', [
  ['catalogue-detective-conan-main-theme', 'Main Theme', { titleJa: '名探偵コナン メインテーマ', aliases: ['Katsuo Ono', 'Detective Conan Main Theme', 'Case Closed', '名探偵コナン メイン・テーマ'] }],
]);
group('Studio Ghibli', ['Anime', 'Film'], 'forestSpirit', [
  ['catalogue-laputa', 'Main Theme', { titleJa: 'メインテーマ', version: 'Castle in the Sky', aliases: ['Laputa'] }],
  ['catalogue-always-with-me', 'Always With Me', { titleJa: 'いつも何度でも', version: 'Spirited Away' }],
  ['catalogue-merry-go-round', 'Merry-Go-Round of Life', { titleJa: '人生のメリーゴーランド', version: 'Howl’s Moving Castle' }],
  ['catalogue-totoro', 'Tonari no Totoro', { titleJa: 'となりのトトロ', version: 'My Neighbor Totoro' }],
  ['catalogue-mononoke-hime-song', 'Mononoke Hime', { titleJa: 'もののけ姫', version: 'Princess Mononoke', aliases: ['Joe Hisaishi', 'Yoshikazu Mera', 'Princess Mononoke Theme', 'もののけ姫'] }],
  ['catalogue-path-of-the-wind-totoro', 'Path of the Wind', { titleJa: '風のとおり道', version: 'My Neighbor Totoro', aliases: ['Joe Hisaishi', 'Kaze no Toorimichi', '風のとおり道'] }],
  ['catalogue-nausicaa-legend-of-the-wind', 'Legend of the Wind', { titleJa: '風の伝説', version: 'Nausicaä of the Valley of the Wind', aliases: ['Joe Hisaishi', 'Kaze no Densetsu', '風の伝説', 'Nausicaä Opening Theme'] }],
]);
group('Digimon', ['Anime'], 'anime', [
  ['catalogue-digimon-butter-fly', 'Butter-Fly', { titleJa: 'Butter-Fly', version: 'Digimon Adventure opening', aliases: ['Kouji Wada', 'Wada Kouji', 'Digimon Adventure', 'Digimon Theme', 'Butterfly'] }],
]);
group('Cowboy Bebop', ['Anime'], 'anime', [
  ['catalogue-bebop-tank', 'Tank!', { titleJa: 'Tank!', version: 'Opening', aliases: ['Yoko Kanno', 'Seatbelts', 'Cowboy Bebop opening', 'Tank'] }],
]);
group('One Piece', ['Anime'], 'anime', [
  ['catalogue-one-piece-we-are', 'We Are!', { titleJa: 'ウィーアー！', version: 'Opening 1', aliases: ['Hiroshi Kitadani', 'We Are', 'One Piece opening 1'] }],
  ['catalogue-one-piece-binks-sake', 'Binks’ Sake', { titleJa: 'ビンクスの酒', version: 'Thriller Bark', aliases: ['Binks\' Sake', 'Bink\'s Sake', 'Binks no Sake', 'Yohoho', 'Brook', 'Kohei Tanaka'] }],
]);

group('Fullmetal Alchemist', ['Anime'], 'anime', [
  ['catalogue-fma-brothers', 'Brothers', { titleJa: 'ブラーチヤ', version: 'Fullmetal Alchemist (2003)', aliases: ['Kyoudai', 'Bratja', 'Michiru Oshima', 'Fullmetal Alchemist 2003 OST'] }],
]);
group('JoJo’s Bizarre Adventure', ['Anime'], 'anime', [
  ['catalogue-jojo-giorno-theme', 'Giorno’s Theme', { titleJa: 'ジョルノのテーマ', version: 'Golden Wind', aliases: ['Giorno\'s Theme', 'Il vento d\'oro', 'Il Vento Doro', 'Yugo Kanno', 'Vento Aureo', 'Giorno Giovanna'] }],
]);
// Film and TV
group('KPop Demon Hunters', ['Film', 'Pop'], 'hunter', [
  ['catalogue-golden', 'Golden', { titleJa: 'ゴールデン', aliases: ['HUNTR/X'] }],
  ['catalogue-saja-boys-soda-pop-chorus', 'Soda Pop', { titleJa: 'ソーダ・ポップ', aliases: ['Saja Boys', 'Soda Pop Saja Boys'] }],
]);
group('Star Wars', ['Film'], 'empire', [
  ['catalogue-imperial-march', 'The Imperial March', { titleJa: '帝国のマーチ', aliases: ['John Williams'] }],
  ['catalogue-mandalorian', 'Main Theme', { titleJa: 'メインテーマ', version: 'The Mandalorian', aliases: ['Ludwig Göransson'], icon: 'film' }],
  ['catalogue-star-wars-main-title', 'Main Title', { titleJa: 'メインテーマ', aliases: ['John Williams', 'A New Hope', 'Star Wars Main Theme', 'Star Wars Theme', 'Luke\'s Theme', 'Episode IV', 'Star Wars Episode IV: A New Hope'] }],
  ['catalogue-star-wars-force-theme', 'The Force Theme', { titleJa: 'フォースのテーマ', version: 'A New Hope', aliases: ['John Williams', 'Binary Sunset', 'Force Theme', 'Episode IV', 'Star Wars Episode IV: A New Hope'] }],
  ['catalogue-duel-of-the-fates-brass', 'Duel of the Fates', { titleJa: '運命の闘い', version: 'The Phantom Menace', aliases: ['John Williams', 'Episode I', 'Star Wars: Episode I – The Phantom Menace'] }],
]);
group('Pirates of the Caribbean', ['Film'], 'pirate', [['catalogue-pirate', 'He’s a Pirate', { titleJa: '彼こそが海賊', aliases: ['Hans Zimmer', 'Klaus Badelt'] }]]);
group('Wallace & Gromit', ['Film'], 'film', [['catalogue-wallace-gromit-main-theme', 'Main Theme', { titleJa: 'メインテーマ', version: 'A Grand Day Out', aliases: ['Julian Nott', 'Wallace and Gromit'] }]]);
group('Beverly Hills Cop', ['Film'], 'film', [['catalogue-axel-f', 'Axel F', { titleJa: 'アクセル・F', aliases: ['Harold Faltermeyer', 'Crazy Frog', 'Le Flic de Beverly Hills'] }]]);
group('Harry Potter', ['Film'], 'wizard', [['catalogue-hedwig', 'Hedwig’s Theme', { titleJa: 'ヘドウィグのテーマ', aliases: ['John Williams'] }]]);
group('The Lord of the Rings', ['Film'], 'film', [
  ['catalogue-concerning-hobbits', 'Concerning Hobbits', { titleJa: 'ホビットについて', aliases: ['Howard Shore'] }],
  ['catalogue-evenstar', 'Evenstar', { titleJa: '宵の明星', aliases: ['Howard Shore'] }],
  ['catalogue-may-it-be', 'May It Be', { titleJa: 'メイ・イット・ビー', aliases: ['Enya'] }],
  ['catalogue-in-dreams', 'In Dreams', { titleJa: 'イン・ドリームス', version: 'The Fellowship of the Ring', aliases: ['Howard Shore', 'Fran Walsh', 'Edward Ross', 'The Breaking of the Fellowship'] }],
  ['catalogue-hobbit-misty-mountains', 'Misty Mountains', { titleJa: '霧ふり山脈', version: 'The Hobbit: An Unexpected Journey', aliases: ['Howard Shore', 'Plan 9', 'David Donaldson', 'David Long', 'Steve Roche', 'Janet Roddick', 'Richard Armitage', 'Far Over the Misty Mountains Cold', 'Misty Mountains Cold', 'The Hobbit'] }],
]);
group('Indiana Jones', ['Film'], 'film', [['catalogue-raiders-march', 'The Raiders March', { titleJa: 'レイダース・マーチ', aliases: ['John Williams'] }]]);
group('The Avengers', ['Film'], 'film', [['catalogue-avengers-main-theme', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['The Avengers', 'The Avengers (2012)', 'Avengers theme', 'Alan Silvestri', 'Marvel', 'Avengers: Doomsday'] }]]);
group('Jurassic Park', ['Film'], 'film', [['catalogue-jurassic-park', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['John Williams'] }]]);
group('James Bond', ['Film'], 'film', [['catalogue-james-bond', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['James Bond Theme', 'Monty Norman'] }]]);
group('Power Rangers', ['Film'], 'film', [['catalogue-go-go-power-rangers', 'Go Go Power Rangers', { titleJa: 'ゴー・ゴー・パワーレンジャー', version: 'Mighty Morphin Power Rangers', aliases: ['Mighty Morphin Power Rangers theme', 'Power Rangers theme', 'Ron Wasserman'] }]]);
group('Mission: Impossible', ['Film'], 'film', [['catalogue-mission-impossible', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Lalo Schifrin'] }]]);
group('The Pink Panther', ['Film'], 'film', [['catalogue-pink-panther', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Henry Mancini'] }]]);
group('Chariots of Fire', ['Film'], 'film', [['catalogue-chariots-of-fire', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Vangelis'] }]]);
group('Rocky', ['Film'], 'film', [['catalogue-gonna-fly-now', 'Gonna Fly Now', { titleJa: 'ロッキーのテーマ', aliases: ['Bill Conti'] }]]);
group('Interstellar', ['Film'], 'film', [['catalogue-cornfield-chase', 'Cornfield Chase', { titleJa: 'コーンフィールド・チェイス', aliases: ['Hans Zimmer'] }]]);
group('The X-Files', ['Film'], 'film', [['catalogue-x-files', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Mark Snow'] }]]);
group('Knight Rider', ['Film'], 'film', [['catalogue-knight-rider', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Stu Phillips'] }]]);
group('The Simpsons', ['Film'], 'film', [['catalogue-simpsons', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Danny Elfman'] }]]);
group('Peanuts', ['Film'], 'film', [['catalogue-linus-and-lucy-ostinato', 'Linus and Lucy', { titleJa: 'ライナス・アンド・ルーシー', version: 'A Charlie Brown Christmas', aliases: ['Vince Guaraldi', 'Vince Guaraldi Trio', 'Charlie Brown', 'Snoopy', 'Peanuts Theme', 'Christmas'] }]]);
group('The Good, the Bad and the Ugly', ['Film'], 'film', [
  ['catalogue-good-bad-ugly-main-theme', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['Ennio Morricone', 'Il buono, il brutto, il cattivo'] }],
]);
group('The Godfather', ['Film'], 'film', [
  ['catalogue-godfather-love-theme', 'Love Theme', { titleJa: '愛のテーマ', aliases: ['Nino Rota', 'Speak Softly, Love', 'Love Theme from The Godfather'] }],
]);
group('El Chavo del Ocho', ['Film'], 'film', [
  ['catalogue-el-chavo-del-ocho-theme', 'Main Theme', { titleJa: 'メインテーマ', aliases: ['The Elephant Never Forgets', 'Jean-Jacques Perrey', 'Marcha turca', 'Turkish March', 'Ludwig van Beethoven', 'Chespirito'] }],
]);
group('The Flintstones', ['Film'], 'film', [
  ['catalogue-meet-the-flintstones', 'Meet the Flintstones', { titleJa: 'ミート・ザ・フリントストーンズ', aliases: ['Hoyt Curtin', 'The Flintstones Theme'] }],
]);
group('The Jungle Book', ['Film'], 'film', [
  ['catalogue-bare-necessities', 'The Bare Necessities', { titleJa: 'ザ・ベア・ネセシティ', version: '1967 film', aliases: ['Terry Gilkyson', 'Phil Harris', 'Bare Necessities'] }],
]);
group('Disney Parks', ['Film'], 'film', [
  ['catalogue-its-a-small-world', 'It’s a Small World', { titleJa: '小さな世界', version: '1964 attraction', aliases: ['Sherman Brothers', 'Richard M. Sherman', 'Robert B. Sherman', 'Small World', 'Its a Small World'] }],
]);
group('Animaniacs', ['Film'], 'film', [
  ['catalogue-animaniacs-theme', 'Main Theme', { titleJa: 'メインテーマ', version: 'TV series (1993)', aliases: ['Richard Stone', 'Tom Ruegger', 'Animaniacs Theme', 'It’s Time for Animaniacs'] }],
]);
group('Winnie the Pooh', ['Film'], 'film', [
  ['catalogue-winnie-the-pooh-theme', 'Winnie the Pooh', { titleJa: 'くまのプーさんのテーマ', version: 'Winnie the Pooh and the Honey Tree (1966)', aliases: ['Sherman Brothers', 'Richard M. Sherman', 'Robert B. Sherman', 'Winnie the Pooh Theme'] }],
]);
group('Forrest Gump', ['Film'], 'film', [
  ['catalogue-forrest-gump-feather-theme', 'Feather Theme', { titleJa: 'フェザー・テーマ', version: 'Film (1994)', aliases: ['Alan Silvestri', 'Forrest Gump Theme', 'Forrest Gump Suite', 'Main Title'] }],
]);
group('Stranger Things', ['Film'], 'film', [
  ['catalogue-stranger-things-arpeggio', 'Main Title', { titleJa: 'メインタイトル', version: 'TV series (2016)', aliases: ['Kyle Dixon', 'Michael Stein', 'Kyle Dixon & Michael Stein', 'Stranger Things Theme', 'Main Theme', 'Survive'] }],
]);
group('Game of Thrones', ['Film'], 'film', [
  ['catalogue-game-of-thrones-main-title', 'Main Title', { titleJa: 'メインタイトル', aliases: ['Game of Thrones Theme', 'Main Theme', 'Ramin Djawadi'] }],
]);
group('Breakfast at Tiffany’s', ['Film'], 'film', [
  ['catalogue-moon-river', 'Moon River', { titleJa: 'ムーン・リバー', version: 'Film (1961)', aliases: ['Henry Mancini', 'Johnny Mercer', 'Audrey Hepburn'] }],
]);
group('The Sound of Music', ['Film'], 'film', [
  ['catalogue-my-favorite-things', 'My Favorite Things', { titleJa: '私のお気に入り', version: 'Film (1965)', aliases: ['Richard Rodgers', 'Oscar Hammerstein II', 'Rodgers and Hammerstein', 'Julie Andrews'] }],
]);
group('Beauty and the Beast', ['Film'], 'film', [
  ['catalogue-belle-beauty-and-the-beast', 'Belle', { titleJa: '朝の風景', version: 'Film (1991)', aliases: ['Alan Menken', 'Howard Ashman', 'Little Town'] }],
]);
group('Aladdin', ['Film'], 'film', [
  ['catalogue-prince-ali', 'Prince Ali', { titleJa: 'プリンス・アリ', version: 'Film (1992)', aliases: ['Alan Menken', 'Howard Ashman', 'Robin Williams'] }],
  ['catalogue-a-whole-new-world', 'A Whole New World', { titleJa: 'ホール・ニュー・ワールド', version: 'Film (1992)', aliases: ['Alan Menken', 'Tim Rice', 'Brad Kane', 'Lea Salonga', 'Peabo Bryson', 'Regina Belle', 'Aladdin'] }],
]);
group('Tangled', ['Film'], 'film', [
  ['catalogue-i-see-the-light', 'I See the Light', { titleJa: '輝く未来', version: 'Film (2010)', aliases: ['Alan Menken', 'Glenn Slater', 'Mandy Moore', 'Zachary Levi', 'Rapunzel'] }],
]);
group('Frozen', ['Film'], 'film', [
  ['catalogue-let-it-go', 'Let It Go', { titleJa: 'レット・イット・ゴー', version: 'Film (2013)', aliases: ['Idina Menzel', 'Kristen Anderson-Lopez', 'Robert Lopez', 'Disney Frozen'] }],
]);
group('Pocahontas', ['Film'], 'film', [
  ['catalogue-just-around-the-riverbend', 'Just Around the Riverbend', { titleJa: '川の向こうで', version: 'Film (1995)', aliases: ['Alan Menken', 'Stephen Schwartz', 'Judy Kuhn', 'Riverbend'] }],
]);
group('Jeopardy!', ['Film'], 'film', [
  ['catalogue-jeopardy-think', 'Think!', { titleJa: 'シンク！', version: 'Final Jeopardy!', aliases: ['Final Jeopardy', 'Jeopardy Theme', 'Think Music', 'Merv Griffin'] }],
]);
group('Les Misérables', ['Film'], 'film', [
  ['catalogue-do-you-hear-the-people-sing', 'Do You Hear the People Sing?', { titleJa: '民衆の歌', version: 'Musical (1980)', aliases: ['Claude-Michel Schönberg', 'Alain Boublil', 'Herbert Kretzmer', 'Les Mis', 'Les Miserables'] }],
]);

group('Moana', ['Film'], 'film', [
  ['catalogue-how-far-ill-go', 'How Far I’ll Go', { titleJa: 'どこまでも', aliases: ['Moana (2016)', 'Lin-Manuel Miranda', 'Auliʻi Cravalho', 'Auli’i Cravalho', 'How Far Ill Go', 'Vaiana', 'Disney'] }],
]);
group('Titanic', ['Film', 'Pop'], 'film', [
  ['catalogue-my-heart-will-go-on', 'My Heart Will Go On', { titleJa: 'マイ・ハート・ウィル・ゴー・オン', aliases: ['Titanic (1997)', 'Céline Dion', 'Celine Dion', 'James Horner', 'Will Jennings', 'Love Theme from Titanic'] }],
]);
group('The Little Mermaid', ['Film'], 'film', [
  ['catalogue-part-of-your-world', 'Part of Your World', { titleJa: 'パート・オブ・ユア・ワールド', aliases: ['The Little Mermaid (1989)', 'Alan Menken', 'Howard Ashman', 'Jodi Benson', 'Ariel', 'Disney'] }],
]);
group('Mulan', ['Film'], 'film', [
  ['catalogue-ill-make-a-man-out-of-you', 'I’ll Make a Man Out of You', { titleJa: '闘志を燃やせ', aliases: ['Mulan (1998)', 'Matthew Wilder', 'David Zippel', 'Donny Osmond', 'Ill Make a Man Out of You', 'Be a Man', 'Disney'] }],
]);
group('Spider-Man', ['Film'], 'film', [
  ['catalogue-spider-man-1967-theme', 'Main Theme', { titleJa: 'メインテーマ', version: '1967 cartoon', aliases: ['Spider-Man', 'Spider-Man theme', 'Spider-Man 1967', 'Bob Harris', 'Paul Francis Webster'] }],
]);
group('Twilight', ['Film', 'Pop'], 'film', [
  ['catalogue-christina-perri-a-thousand-years', 'A Thousand Years', { titleJa: 'ア・サウザンド・イヤーズ', version: 'The Twilight Saga: Breaking Dawn - Part 1', aliases: ['Christina Perri', 'Breaking Dawn', 'David Hodges', 'Thousand Years'] }],
]);
// Pop: no franchise, so the artist is the context shown with each song.
group('Pop', ['Pop'], 'microphone', [
  ['catalogue-never-gonna', 'Never Gonna Give You Up', { titleJa: 'ネバー・ゴナ・ギヴ・ユー・アップ', artist: 'Rick Astley', icon: 'heart' }],
  ['catalogue-take-on-me', 'Take On Me', { titleJa: 'テイク・オン・ミー', artist: 'a-ha', icon: 'cassette' }],
  ['catalogue-final-countdown', 'The Final Countdown', { titleJa: 'ザ・ファイナル・カウントダウン', artist: 'Europe', icon: 'rocket' }],
  ['catalogue-numb', 'Numb', { titleJa: 'ナム', artist: 'Linkin Park', icon: 'waveform' }],
  ['v1', 'In the End', { titleJa: 'イン・ジ・エンド', artist: 'Linkin Park', icon: 'hourglass' }],
  ['catalogue-all-star', 'All Star', { titleJa: 'オール・スター', artist: 'Smash Mouth', icon: 'star' }],
  ['catalogue-eye-of-the-tiger', 'Eye of the Tiger', { titleJa: 'アイ・オブ・ザ・タイガー', artist: 'Survivor' }],
  ['catalogue-everybody-wants-to-rule-the-world', 'Everybody Wants to Rule the World', { titleJa: 'エブリバディ・ウォンツ・トゥ・ルール・ザ・ワールド', artist: 'Tears for Fears' }],
  ['catalogue-smooth-criminal', 'Smooth Criminal', { titleJa: 'スムーズ・クリミナル', artist: 'Michael Jackson' }],
  ['catalogue-gimme-gimme-gimme', 'Gimme! Gimme! Gimme!', { titleJa: 'ギミ！ギミ！ギミ！', artist: 'ABBA' }],
  ['catalogue-another-one-bites-the-dust', 'Another One Bites the Dust', { titleJa: '地獄へ道づれ', artist: 'Queen', icon: 'waveform' }],
  ['catalogue-seven-nation-army', 'Seven Nation Army', { titleJa: 'セブン・ネイション・アーミー', artist: 'The White Stripes', icon: 'waveform' }],
  ['catalogue-children', 'Children', { titleJa: 'チルドレン', artist: 'Robert Miles', icon: 'cassette' }],
  ['catalogue-sandstorm', 'Sandstorm', { titleJa: 'サンドストーム', artist: 'Darude', icon: 'waveform' }],
  ['catalogue-astronomia', 'Astronomia', { titleJa: 'アストロノミア', artist: 'Vicetone & Tony Igy', aliases: ['Coffin Dance'], icon: 'cassette' }],
  ['catalogue-blinding-lights', 'Blinding Lights', { titleJa: 'ブラインディング・ライツ', artist: 'The Weeknd', icon: 'cassette' }],
  ['catalogue-fate-of-ophelia', 'The Fate of Ophelia', { titleJa: 'ザ・フェイト・オブ・オフィーリア', artist: 'Taylor Swift', icon: 'flower' }],
  ['catalogue-stateside', 'Stateside', { titleJa: 'ステイトサイド', artist: 'PinkPantheress & Zara Larsson' }],
  ['catalogue-man-i-need', 'Man I Need', { titleJa: 'マン・アイ・ニード', artist: 'Olivia Dean' }],
  ['catalogue-wind-of-change-whistle', 'Wind of Change', { titleJa: 'ウィンド・オブ・チェンジ', artist: 'Scorpions', aliases: ['Klaus Meine'], icon: 'cassette' }],
  ['catalogue-cant-help-falling-in-love', 'Can’t Help Falling in Love', { titleJa: '好きにならずにいられない', artist: 'Elvis Presley', aliases: ['Cant Help Falling in Love'], icon: 'heart' }],
  ['catalogue-hey-jude-opening', 'Hey Jude', { titleJa: 'ヘイ・ジュード', artist: 'The Beatles', aliases: ['Lennon-McCartney', 'Paul McCartney'] }],
  ['catalogue-lambada', 'Lambada', { titleJa: 'ランバダ', artist: 'Kaoma', aliases: ['Chorando se foi', 'Llorando se fue', 'Los Kjarkas', 'Gonzalo Hermosa', 'Ulises Hermosa'], icon: 'waveform' }],
  ['catalogue-tide-is-high-chorus', 'The Tide Is High', { titleJa: 'ザ・タイド・イズ・ハイ', artist: 'Atomic Kitten', aliases: ['The Tide Is High (Get the Feeling)', 'Blondie', 'The Paragons', 'John Holt'], icon: 'waveform' }],
  ['catalogue-next-episode-riff', 'The Next Episode', { titleJa: 'ザ・ネクスト・エピソード', artist: 'Dr. Dre & Snoop Dogg', aliases: ['Dr. Dre feat. Snoop Dogg', 'Snoop Dogg', '2001', 'David McCallum', 'Next Episode'], icon: 'microphone' }],
  ['catalogue-hips-dont-lie-horn-riff', 'Hips Don’t Lie', { titleJa: 'ヒップス・ドント・ライ', artist: 'Shakira & Wyclef Jean', aliases: ['Hips Dont Lie', 'Shakira', 'Wyclef Jean'], icon: 'waveform' }],
  ['catalogue-eleanor-rigby-verse', 'Eleanor Rigby', { titleJa: 'エリナー・リグビー', artist: 'The Beatles', aliases: ['Revolver', 'Lennon-McCartney', 'Paul McCartney'] }],
  ['catalogue-yesterday-first-line', 'Yesterday', { titleJa: 'イエスタデイ', artist: 'The Beatles', aliases: ['Help!', 'Lennon-McCartney', 'Paul McCartney'] }],
  ['catalogue-obladi-chorus', 'Ob-La-Di, Ob-La-Da', { titleJa: 'オブ・ラ・ディ、オブ・ラ・ダ', artist: 'The Beatles', aliases: ['Obladi Oblada', 'White Album', 'Lennon-McCartney', 'Paul McCartney'] }],
  ['catalogue-yellow-submarine-verse', 'Yellow Submarine', { titleJa: 'イエロー・サブマリン', artist: 'The Beatles', aliases: ['Revolver', 'Lennon-McCartney', 'Ringo Starr'] }],
  ['catalogue-come-as-you-are-riff', 'Come As You Are', { titleJa: 'カム・アズ・ユー・アー', artist: 'Nirvana', aliases: ['Nevermind', 'Kurt Cobain'], icon: 'waveform' }],
  ['catalogue-beat-it-bass-riff', 'Beat It', { titleJa: 'ビート・イット', artist: 'Michael Jackson', aliases: ['Thriller', 'Quincy Jones'], icon: 'waveform' }],
  ['catalogue-dont-look-back-in-anger-chorus', 'Don’t Look Back in Anger', { titleJa: 'ドント・ルック・バック・イン・アンガー', artist: 'Oasis', aliases: ['Dont Look Back in Anger', 'Noel Gallagher', 'Morning Glory'] }],
  ['catalogue-shape-of-you-marimba', 'Shape of You', { titleJa: 'シェイプ・オブ・ユー', artist: 'Ed Sheeran', aliases: ['Divide', 'Marimba'], icon: 'cassette' }],
  ['catalogue-we-are-the-champions-chorus', 'We Are the Champions', { titleJa: '伝説のチャンピオン', artist: 'Queen', aliases: ['Freddie Mercury', 'News of the World'], icon: 'star' }],
  ['catalogue-fix-you-chorus', 'Fix You', { titleJa: 'フィックス・ユー', artist: 'Coldplay', aliases: ['X&Y', 'Chris Martin'], icon: 'heart' }],
  ['catalogue-cotton-eye-joe-fiddle', 'Cotton Eye Joe', { titleJa: 'コットン・アイ・ジョー', artist: 'Rednex', aliases: ['Cotton-Eye Joe', 'Rednex', 'Sex & Violins'] }],
  ['catalogue-the-sign-synth-hook', 'The Sign', { titleJa: 'ザ・サイン', artist: 'Ace of Base', aliases: ['Ace of Base', 'Happy Nation'] }],
  ['catalogue-what-is-love-chorus', 'What Is Love', { titleJa: 'ホワット・イズ・ラブ', artist: 'Haddaway', aliases: ['Haddaway', 'The Album', 'Night at the Roxbury'] }],
  ['catalogue-let-it-be-verse', 'Let It Be', { titleJa: 'レット・イット・ビー', artist: 'The Beatles', aliases: ['Beatles', 'Lennon-McCartney', 'Paul McCartney'] }],
  ['catalogue-bohemian-rhapsody-mama', 'Bohemian Rhapsody', { titleJa: 'ボヘミアン・ラプソディ', artist: 'Queen', aliases: ['Queen', 'Freddie Mercury', 'A Night at the Opera'] }],
  ['catalogue-time-after-time-chorus', 'Time After Time', { titleJa: 'タイム・アフター・タイム', artist: 'Cyndi Lauper', aliases: ['She’s So Unusual', 'Rob Hyman'] }],
  ['catalogue-lean-on-me-opening', 'Lean on Me', { titleJa: 'リーン・オン・ミー', artist: 'Bill Withers', aliases: ['Still Bill'] }],
  ['catalogue-have-you-ever-seen-the-rain-verse', 'Have You Ever Seen the Rain?', { titleJa: '雨を見たかい', artist: 'Creedence Clearwater Revival', aliases: ['Pendulum', 'John Fogerty', 'CCR'] }],
  ['catalogue-enter-sandman-riff', 'Enter Sandman', { titleJa: 'エンター・サンドマン', artist: 'Metallica', aliases: ['Metallica (Black Album)', 'James Hetfield'] }],
  ['catalogue-aqua-barbie-girl-verse', 'Barbie Girl', { titleJa: 'バービー・ガール', artist: 'Aqua', aliases: ['Aquarium'] }],
  ['catalogue-ewf-september-chorus', 'September', { titleJa: 'セプテンバー', artist: 'Earth, Wind & Fire', aliases: ['The Best of Earth, Wind & Fire Vol. 1', 'Maurice White'] }],
  ['catalogue-do-i-wanna-know-riff', 'Do I Wanna Know?', { titleJa: 'ドゥ・アイ・ワナ・ノウ？', artist: 'Arctic Monkeys', aliases: ['AM', 'Alex Turner', 'Do I Wanna Know'] }],
  ['catalogue-ymca-verse', 'Y.M.C.A.', { titleJa: 'Y.M.C.A.', artist: 'Village People', aliases: ['YMCA', 'Village People', 'Cruisin', 'Jacques Morali', 'Victor Willis'] }],
  ['catalogue-cant-buy-me-love-chorus', 'Can’t Buy Me Love', { titleJa: 'キャント・バイ・ミー・ラブ', artist: 'The Beatles', aliases: ['Can\'t Buy Me Love', 'Beatles', 'A Hard Day\'s Night', 'Lennon-McCartney', 'Paul McCartney'] }],
  ['catalogue-eight-days-a-week-verse', 'Eight Days a Week', { titleJa: 'エイト・デイズ・ア・ウィーク', artist: 'The Beatles', aliases: ['Beatles', 'Beatles for Sale', 'Lennon-McCartney', 'Paul McCartney'] }],
  ['catalogue-michelle-verse', 'Michelle', { titleJa: 'ミッシェル', artist: 'The Beatles', aliases: ['Beatles', 'Rubber Soul', 'Michelle Ma Belle', 'Lennon-McCartney', 'Paul McCartney'] }],
  ['catalogue-still-havent-found-chorus', 'I Still Haven’t Found What I’m Looking For', { titleJa: 'アイ・スティル・ハヴント・ファウンド', artist: 'U2', aliases: ['I Still Haven\'t Found What I\'m Looking For', 'U2', 'The Joshua Tree', 'Still Haven\'t Found'] }],
  ['catalogue-sunday-bloody-sunday-intro', 'Sunday Bloody Sunday', { titleJa: 'ブラディ・サンデー', artist: 'U2', aliases: ['U2', 'War'] }],
  ['catalogue-yesterday-once-more-chorus', 'Yesterday Once More', { titleJa: 'イエスタデイ・ワンス・モア', artist: 'The Carpenters', aliases: ['Carpenters', 'Karen Carpenter', 'Now & Then', 'Richard Carpenter', 'John Bettis'] }],
  ['catalogue-another-day-in-paradise-intro', 'Another Day in Paradise', { titleJa: 'アナザー・デイ・イン・パラダイス', artist: 'Phil Collins', aliases: ['Phil Collins', '...But Seriously'] }],
  ['catalogue-daydream-believer-chorus', 'Daydream Believer', { titleJa: 'デイドリーム・ビリーバー', artist: 'The Monkees', aliases: ['Monkees', 'John Stewart'] }],
  ['catalogue-here-there-and-everywhere-verse', 'Here, There and Everywhere', { titleJa: 'ヒア・ゼア・アンド・エヴリホエア', artist: 'The Beatles', aliases: ['Beatles', 'Lennon-McCartney', 'Paul McCartney', 'Revolver'] }],
  ['catalogue-fool-on-the-hill-chorus', 'The Fool on the Hill', { titleJa: 'ザ・フール・オン・ザ・ヒル', artist: 'The Beatles', aliases: ['Beatles', 'Lennon-McCartney', 'Paul McCartney', 'Magical Mystery Tour'] }],
  ['catalogue-knowing-me-verse', 'Knowing Me, Knowing You', { titleJa: 'ノウイング・ミー、ノウイング・ユー', artist: 'ABBA', aliases: ['Abba', 'Arrival'] }],
  ['catalogue-black-or-white-verse', 'Black or White', { titleJa: 'ブラック・オア・ホワイト', artist: 'Michael Jackson', aliases: ['Michael Jackson', 'Dangerous'] }],
  ['catalogue-caramelldansen', 'Caramelldansen', { titleJa: 'キャラメルダンセン', artist: 'Caramell', aliases: ['Caramella Girls', 'Uma Uma', 'Speedycake', 'Caramelldansen Speedycake remix'] }],
  ['catalogue-hate-that-i-made-you-love-me', 'hate that i made you love me', { titleJa: 'ヘイト・ザット・アイ・メイド・ユー・ラブ・ミー', artist: 'Ariana Grande' }],
  ['catalogue-dracula', 'Dracula', { titleJa: 'ドラキュラ', artist: 'Tame Impala', aliases: ['Kevin Parker'] }],
  ['catalogue-manchild', 'Manchild', { titleJa: 'マンチャイルド', artist: 'Sabrina Carpenter' }],
  ['catalogue-end-of-beginning', 'End of Beginning', { titleJa: 'エンド・オブ・ビギニング', artist: 'Djo', aliases: ['Joe Keery'] }],
  ['catalogue-wildflower', 'Wildflower', { titleJa: 'ワイルドフラワー', artist: 'Billie Eilish' }],
  ['catalogue-rockin-around-the-christmas-tree', 'Rockin’ Around the Christmas Tree', { titleJa: 'ロッキン・アラウンド・ザ・クリスマスツリー', artist: 'Brenda Lee', aliases: ['Rockin\' Around the Christmas Tree', 'Rockin Around the Christmas Tree', 'Johnny Marks', 'Christmas'] }],
  ['catalogue-cliff-richard-congratulations', 'Congratulations', { titleJa: 'コングラチュレーションズ', artist: 'Cliff Richard', aliases: ['Congratulations (Cliff Richard)', 'Eurovision 1968', 'Bill Martin', 'Phil Coulter'] }],
  ['catalogue-bts-butter-chorus', 'Butter', { titleJa: 'バター', artist: 'BTS', aliases: ['Bangtan Boys', 'Bangtan Sonyeondan', 'Butter BTS'] }],
  ['catalogue-gorillaz-feel-good-inc-bass-riff', 'Feel Good Inc.', { titleJa: 'フィール・グッド・インク', artist: 'Gorillaz', aliases: ['Feel Good Inc', 'Demon Days', 'De La Soul', 'Damon Albarn'] }],
  ['catalogue-yiruma-river-flows-in-you-theme', 'River Flows in You', { titleJa: 'リバー・フローズ・イン・ユー', artist: 'Yiruma', aliases: ['River Flows In You', 'First Love', 'Lee Ru-ma'] }],
  ['catalogue-stop-the-wedding', 'Stop The Wedding!', { titleJa: 'ストップ・ザ・ウェディング！', artist: 'Ashe', aliases: ['Stop The Wedding'] }],
  ['catalogue-oh-yeah', 'oh yeah?', { titleJa: 'オー・イエー？', artist: 'Steve Lacy', aliases: ['Oh Yeah'] }],
  ['catalogue-love-me-not', 'Love Me Not', { titleJa: 'ラブ・ミー・ノット', artist: 'Ravyn Lenae' }],
  ['catalogue-five-hundred-miles', '500 Miles', { titleJa: '500マイル', artist: 'Peter, Paul & Mary', aliases: ['Peter, Paul and Mary', 'Hedy West', '500 Miles Away From Home', 'Five Hundred Miles'] }],
  ['catalogue-mr-know-it-all', 'Mr. Know It All', { titleJa: 'ミスター・ノウ・イット・オール', artist: 'Teddy Swims', aliases: ['Mr Know It All'] }],
  ['catalogue-carry-that-weight', 'Carry That Weight', { titleJa: 'キャリー・ザット・ウェイト', artist: 'The Beatles', aliases: ['Beatles', 'Abbey Road'] }],
  ['catalogue-bloody-mary', 'Bloody Mary', { titleJa: 'ブラッディ・メアリー', artist: 'Lady Gaga', aliases: ['Wednesday dance'] }],
  ['catalogue-the-one-that-got-away', 'The One That Got Away', { titleJa: 'ザ・ワン・ザット・ゴット・アウェイ', artist: 'Katy Perry' }],
  ['catalogue-swim', 'Swim', { titleJa: 'スウィム', artist: 'BTS' }],
  ['catalogue-good-luck-babe', 'Good Luck, Babe!', { titleJa: 'グッド・ラック、ベイブ！', artist: 'Chappell Roan', aliases: ['Good Luck Babe'] }],
  ['catalogue-choosin-texas', 'Choosin’ Texas', { titleJa: 'チュージン・テキサス', artist: 'Ella Langley', aliases: ['Choosin\' Texas', 'Choosing Texas'] }],
  ['catalogue-aperture', 'Aperture', { titleJa: 'アパーチャー', artist: 'Harry Styles' }],
  ['catalogue-lose-control', 'Lose Control', { titleJa: 'ルーズ・コントロール', artist: 'Teddy Swims' }],
  ['catalogue-mr-brightside', 'Mr. Brightside', { titleJa: 'ミスター・ブライトサイド', artist: 'The Killers', aliases: ['Mr Brightside', 'Mister Brightside'] }],
  ['catalogue-creep', 'Creep', { titleJa: 'クリープ', artist: 'Radiohead' }],
  ['catalogue-smashing-pumpkins-1979', '1979', { titleJa: '1979', artist: 'The Smashing Pumpkins', aliases: ['Smashing Pumpkins', 'Nineteen Seventy-Nine'] }],
  ['catalogue-we-are-charlie-kirk', 'We Are Charlie Kirk', { titleJa: 'ウィー・アー・チャーリー・カーク', artist: 'Spalexma', aliases: ['SP Music Project', 'Charlie Kirk'] }],
  ['catalogue-smells-like-teen-spirit', 'Smells Like Teen Spirit', { titleJa: 'スメルズ・ライク・ティーン・スピリット', artist: 'Nirvana', aliases: ['Teen Spirit'] }],
  ['catalogue-birds-of-a-feather', 'Birds of a Feather', { titleJa: 'バーズ・オブ・ア・フェザー', artist: 'Billie Eilish' }],
  ['catalogue-all-i-want-for-christmas-is-you', 'All I Want for Christmas Is You', { titleJa: 'オール・アイ・ウォント・フォー・クリスマス・イズ・ユー', artist: 'Mariah Carey', aliases: ['Mariah Carey', 'Merry Christmas', 'Christmas'] }],
  ['catalogue-last-christmas', 'Last Christmas', { titleJa: 'ラスト・クリスマス', artist: 'Wham!', aliases: ['Wham!', 'George Michael', 'Christmas'] }],
  ['catalogue-feliz-navidad', 'Feliz Navidad', { titleJa: 'フェリス・ナビダ', artist: 'José Feliciano', aliases: ['José Feliciano', 'Christmas'] }],
  ['catalogue-jingle-bell-rock', 'Jingle Bell Rock', { titleJa: 'ジングル・ベル・ロック', artist: 'Bobby Helms', aliases: ['Bobby Helms', 'Christmas'] }],
  ['catalogue-rudolph-the-red-nosed-reindeer', 'Rudolph the Red-Nosed Reindeer', { titleJa: '赤鼻のトナカイ', artist: 'Gene Autry', aliases: ['Gene Autry', 'Johnny Marks', 'Christmas'] }],
  ['catalogue-billie-jean-bass-riff', 'Billie Jean', { titleJa: 'ビリー・ジーン', artist: 'Michael Jackson', aliases: ['Thriller', 'Quincy Jones', 'Louis Johnson'], icon: 'waveform' }],
  ['catalogue-boston-chorus', 'Boston', { titleJa: 'ボストン', artist: 'Stella Lefty', aliases: ['Long Way Home', 'Is This Heaven?', 'Stick Season', 'Noah Kahan'] }],
  ['catalogue-thunderstruck-riff', 'Thunderstruck', { titleJa: 'サンダー・ストラック', artist: 'AC/DC', aliases: ['The Razors Edge', 'Angus Young', 'ACDC'] }],
  ['catalogue-smoke-on-the-water-riff', 'Smoke on the Water', { titleJa: 'スモーク・オン・ザ・ウォーター', artist: 'Deep Purple', aliases: ['Machine Head', 'Ritchie Blackmore'] }],
  ['catalogue-u-cant-touch-this-bass-riff', 'U Can’t Touch This', { titleJa: 'ユー・キャント・タッチ・ジス', artist: 'MC Hammer', aliases: ['Can’t Touch This', 'Hammer Time', 'Super Freak', 'Rick James'] }],
  ['catalogue-welcome-to-the-black-parade-piano-intro', 'Welcome to the Black Parade', { titleJa: 'ウェルカム・トゥ・ザ・ブラック・パレード', artist: 'My Chemical Romance', aliases: ['The Black Parade', 'MCR'] }],
  ['catalogue-wonderwall-chorus', 'Wonderwall', { titleJa: 'ワンダーウォール', artist: 'Oasis', aliases: ['(What’s the Story) Morning Glory?', 'Noel Gallagher'] }],
  ['catalogue-no-surprises-intro', 'No Surprises', { titleJa: 'ノー・サプライゼズ', artist: 'Radiohead', aliases: ['OK Computer', 'Thom Yorke'] }],
  ['catalogue-avril-14th-piano', 'Avril 14th', { titleJa: 'アヴリル・フォーティーンス', artist: 'Aphex Twin', aliases: ['Drukqs', 'Richard D. James'] }],
  ['catalogue-lamour-toujours-chorus', 'L’Amour Toujours', { titleJa: 'ラムール・トゥジュール', artist: 'Gigi D’Agostino', aliases: ['I’ll Fly With You'] }],
  ['catalogue-mask-off-flute', 'Mask Off', { titleJa: 'マスク・オフ', artist: 'Future', aliases: ['Prison Song', 'Tommy Butler', 'Metro Boomin'] }],
  ['catalogue-see-you-again', 'See You Again', { titleJa: 'シー・ユー・アゲイン', artist: 'Wiz Khalifa & Charlie Puth', aliases: ['Furious 7', 'Fast & Furious', 'Paul Walker tribute'] }],
  ['catalogue-im-good-blue', 'I’m Good (Blue)', { titleJa: 'アイム・グッド（ブルー）', artist: 'David Guetta & Bebe Rexha', aliases: ['Im Good', 'I\'m Good', 'Blue (Da Ba Dee)', 'Eiffel 65'] }],
  ['catalogue-senorita', 'Señorita', { titleJa: 'セニョリータ', artist: 'Shawn Mendes & Camila Cabello', aliases: ['Senorita'] }],
  ['catalogue-apt', 'APT.', { titleJa: 'アパトゥ', artist: 'ROSÉ & Bruno Mars', aliases: ['APT', 'Apateu', 'Rose', 'Blackpink'] }],
  ['catalogue-wonderful-christmastime-refrain', 'Wonderful Christmastime', { titleJa: 'ワンダフル・クリスマスタイム', artist: 'Paul McCartney', aliases: ['Wonderful Christmas Time', 'Wings', 'Christmas'], icon: 'star' }],
  ['catalogue-let-it-snow', 'Let It Snow! Let It Snow! Let It Snow!', { titleJa: 'レット・イット・スノウ', artist: 'Dean Martin', aliases: ['Let It Snow', 'Frank Sinatra', 'Sammy Cahn', 'Jule Styne', 'Christmas'], icon: 'star' }],
  ['catalogue-its-the-most-wonderful-time-of-the-year', 'It’s the Most Wonderful Time of the Year', { titleJa: 'イッツ・ザ・モスト・ワンダフル・タイム・オブ・ザ・イヤー', artist: 'Andy Williams', aliases: ['It\'s the Most Wonderful Time of the Year', 'Most Wonderful Time of the Year', 'Edward Pola', 'George Wyle', 'Christmas'], icon: 'star' }],
  ['catalogue-santa-tell-me', 'Santa Tell Me', { titleJa: 'サンタ・テル・ミー', artist: 'Ariana Grande', aliases: ['Christmas'], icon: 'star' }],
  ['catalogue-snowman', 'Snowman', { titleJa: 'スノーマン', artist: 'Sia', aliases: ['Everyday Is Christmas', 'Christmas'], icon: 'star' }],
  ['catalogue-underneath-the-tree', 'Underneath the Tree', { titleJa: 'アンダーニース・ザ・ツリー', artist: 'Kelly Clarkson', aliases: ['Wrapped in Red', 'Christmas'], icon: 'star' }],
  ['catalogue-happy-xmas-war-is-over', 'Happy Xmas (War Is Over)', { titleJa: 'ハッピー・クリスマス', artist: 'John Lennon & Yoko Ono', aliases: ['Happy Xmas', 'Happy Christmas', 'War Is Over', 'So This Is Christmas', 'Plastic Ono Band', 'Christmas'], icon: 'star' }],
  ['catalogue-hallelujah', 'Hallelujah', { titleJa: 'ハレルヤ', artist: 'Pentatonix', aliases: ['Leonard Cohen', 'Jeff Buckley', 'Christmas'], icon: 'star' }],
  ['catalogue-sleigh-ride', 'Sleigh Ride', { titleJa: 'スレイ・ライド', artist: 'The Ronettes', aliases: ['Ronettes', 'Leroy Anderson', 'Mitchell Parish', 'Christmas'], icon: 'star' }],
]);

// Classics
group('Classics', ['Classics'], 'lyre', [
  ['ode', 'Ode to Joy', { titleJa: '歓喜の歌', artist: 'Ludwig van Beethoven', aliases: ['Beethoven'] }],
  ['birthday', 'Happy Birthday', { titleJa: 'ハッピーバースデー', artist: 'Traditional', icon: 'cake' }],
  ['twinkle', 'Twinkle, Twinkle, Little Star', { titleJa: 'きらきら星', artist: 'Traditional', aliases: ['Twinkle Twinkle'], icon: 'star' }],
  ['catalogue-hall-of-the-mountain-king', 'In the Hall of the Mountain King', { titleJa: '山の魔王の宮殿にて', artist: 'Edvard Grieg', version: 'Peer Gynt', aliases: ['Grieg', 'I Dovregubbens hall'] }],
  ['catalogue-fur-elise', 'Für Elise', { titleJa: 'エリーゼのために', artist: 'Ludwig van Beethoven', aliases: ['Beethoven', 'Fur Elise', 'Bagatelle WoO 59'] }],
  ['catalogue-eine-kleine-nachtmusik', 'Eine kleine Nachtmusik', { titleJa: 'アイネ・クライネ・ナハトムジーク', artist: 'Wolfgang Amadeus Mozart', aliases: ['Mozart', 'Serenade K. 525'] }],
  ['catalogue-vivaldi-spring-ritornello', 'Spring', { titleJa: '春', artist: 'Antonio Vivaldi', version: 'The Four Seasons, I. Allegro', aliases: ['Vivaldi', 'La Primavera', 'The Four Seasons', 'Le quattro stagioni', 'RV 269', 'Op. 8 No. 1'], icon: 'flower' }],
  ['catalogue-mozart-rondo-alla-turca', 'Rondo alla Turca', { titleJa: 'トルコ行進曲', artist: 'Wolfgang Amadeus Mozart', version: 'Piano Sonata No. 11, K. 331', aliases: ['Mozart', 'Turkish March', 'Alla Turca', 'K. 331', 'Marcia alla turca'] }],
  ['catalogue-bach-minuet-in-g', 'Minuet in G', { titleJa: 'メヌエット ト長調', artist: 'Christian Petzold', version: 'Notebook for Anna Magdalena Bach, BWV Anh. 114', aliases: ['Johann Sebastian Bach', 'Bach', 'BWV Anh. 114', 'Minuet in G major', 'Menuet', 'Petzold'] }],
  ['catalogue-greensleeves-verse', 'Greensleeves', { titleJa: 'グリーンスリーブス', artist: 'Traditional', aliases: ['Green Sleeves', 'English folk song'], icon: 'flower' }],
  ['catalogue-bella-ciao', 'Bella Ciao', { titleJa: 'ベラ・チャオ', artist: 'Traditional', aliases: ['Italian folk song', 'La Casa de Papel', 'Money Heist', 'Partisan song'], icon: 'flower' }],
  ['catalogue-brahms-lullaby', 'Lullaby', { titleJa: 'ブラームスの子守歌', artist: 'Johannes Brahms', version: 'Wiegenlied, Op. 49 No. 4', aliases: ['Brahms', 'Brahms’ Lullaby', 'Wiegenlied', 'Cradle Song', 'Op. 49 No. 4'], icon: 'moon' }],
  ['catalogue-swan-lake-theme', 'Swan Lake', { titleJa: '白鳥の湖', artist: 'Pyotr Ilyich Tchaikovsky', version: 'Swan theme, Op. 20', aliases: ['Tchaikovsky', 'Swan Theme', 'Le Lac des cygnes', 'Lebedinoye ozero', 'Op. 20'] }],
  ['catalogue-we-wish-you-a-merry-christmas', 'We Wish You a Merry Christmas', { titleJa: 'ウィー・ウィッシュ・ユー・ア・メリー・クリスマス', artist: 'Traditional', aliases: ['English carol', 'West Country carol', 'Christmas carol'], icon: 'star' }],
  ['catalogue-joy-to-the-world', 'Joy to the World', { titleJa: 'もろびとこぞりて', artist: 'George Frideric Handel & Isaac Watts', version: 'Hymn tune Antioch', aliases: ['Handel', 'Isaac Watts', 'Lowell Mason', 'Antioch'], icon: 'star' }],
  ['catalogue-deck-the-halls', 'Deck the Halls', { titleJa: 'ひいらぎかざろう', artist: 'Traditional', aliases: ['Deck the Hall', 'Nos Galan', 'Welsh carol', 'Thomas Oliphant'], icon: 'star' }],
  ['catalogue-pachelbel-canon', 'Canon in D', { titleJa: 'カノン ニ長調', artist: 'Johann Pachelbel', version: 'Canon per 3 Violini e Basso', aliases: ['Pachelbel', 'Pachelbel’s Canon', 'Kanon und Gigue', 'P. 37'] }],
  ['catalogue-chopin-nocturne-op9-no2-opening', 'Nocturne in E-flat major', { titleJa: '夜想曲 変ホ長調', artist: 'Frédéric Chopin', version: 'Op. 9 No. 2', aliases: ['Chopin', 'Nocturne Op. 9 No. 2', 'Nocturne No. 2', 'Nocturne in Eb'], icon: 'moon' }],
  ['catalogue-air-on-the-g-string', 'Air on the G String', { titleJa: 'G線上のアリア', artist: 'Johann Sebastian Bach', version: 'Orchestral Suite No. 3, BWV 1068', aliases: ['Bach', 'Air', 'BWV 1068', 'Aria', 'Suite No. 3 in D major'] }],
  ['catalogue-auld-lang-syne', 'Auld Lang Syne', { titleJa: '蛍の光', artist: 'Traditional', aliases: ['Robert Burns', 'Scottish song', 'New Year song'], icon: 'clock' }],
  ['catalogue-nokia-tune-grande-valse', 'Gran Vals', { titleJa: 'グラン・ワルツ', version: 'Nokia tune', artist: 'Francisco Tárrega', aliases: ['Nokia Tune', 'Nokia ringtone', 'Grande Valse', 'Gran Vals (Nokia tune)', 'Tarrega'] }],
  ['catalogue-daisy-bell', 'Daisy Bell', { titleJa: 'デイジー・ベル', artist: 'Harry Dacre', aliases: ['Bicycle Built for Two', 'Daisy Daisy', 'HAL 9000', 'Daisy Bell (Bicycle Built for Two)'] }],
  ['catalogue-jingle-bells', 'Jingle Bells', { titleJa: 'ジングルベル', artist: 'Traditional', aliases: ['Christmas carol', 'James Lord Pierpont', 'Christmas'], icon: 'star' }],
  ['catalogue-carol-of-the-bells', 'Carol of the Bells', { titleJa: 'キャロル・オブ・ザ・ベルズ', artist: 'Mykola Leontovych', version: 'Wilhousky arrangement', aliases: ['Leontovych', 'Peter Wilhousky', 'Shchedryk', 'Christmas carol'], icon: 'star' }],
  ['catalogue-sugar-plum-fairy', 'Dance of the Sugar Plum Fairy', { titleJa: '金平糖の精の踊り', artist: 'Pyotr Ilyich Tchaikovsky', version: 'The Nutcracker, Op. 71', aliases: ['Tchaikovsky', 'Sugar Plum Fairy', 'Nutcracker', 'Danse de la Fée Dragée', 'Dance of the Candy Fairy', 'Christmas'], icon: 'star' }],
  ['catalogue-nanny-nanny-boo-boo', 'Nanny Nanny Boo Boo', { titleJa: 'ナニー・ナニー・ブー・ブー', artist: 'Traditional', aliases: ['playground chant', 'teasing chant', 'children’s song'] }],
  ['catalogue-toreador-song-refrain', 'Toreador Song', { titleJa: '闘牛士の歌', version: 'Carmen', artist: 'Georges Bizet', aliases: ['Votre toast, je peux vous le rendre', 'Toreador March', 'Escamillo', 'Five Nights at Freddy’s', 'FNAF'] }],
  ['catalogue-hot-cross-buns', 'Hot Cross Buns', { titleJa: 'ホット・クロス・バンズ', artist: 'Traditional', aliases: ['One a Penny, Two a Penny', 'Nursery rhyme'] }],
]);

/** Notes of the arrangement a lesson opens with: bends on, ornaments kept. */
export function openingNotes(track: DemoTrack): Note[] {
  return prepareMelody(track, { simplify: false, maxBend: 2 }).notes;
}

/** Entries of tracks that carry their notes; the difficulty is rated from them. */
export function createSongbookEntries(tracks: readonly DemoTrack[]): (SongbookEntry & { track: DemoTrack })[];
/** Entries of a listing; a summary brings its difficulty, rated ahead of time from the same notes. */
export function createSongbookEntries(tracks: readonly (DemoTrack | TrackSummary)[]): SongbookEntry[];
export function createSongbookEntries(tracks: readonly (DemoTrack | TrackSummary)[]): SongbookEntry[] {
  return tracks.map((track) => {
    const meta = metadata.get(track.id);
    return {
      track, id: track.id,
      difficulty: 'melody' in track ? rateDifficulty(openingNotes(track), track.tempoBpm) : track.difficulty,
      ...(meta ?? { title: track.title, universe: 'Other melodies', categories: ['Other'] as const, icon: 'music', universeIcon: 'music', aliases: [] }),
      // The songbook's short Japanese title wins; the track's full titleJa is the fallback.
      titleJa: meta?.titleJa ?? track.titleJa,
      subtitleJa: track.subtitleJa,
    };
  });
}

export interface LetterAnchor { letter: string; id: string }

/** Index letter of a title: its first letter or digit, accents folded; digits and non-Latin letters become '#'. */
function indexLetter(title: string): string {
  const first = title.normalize('NFD').replace(/[̀-ͯ]/g, '').match(/[\p{L}\p{N}]/u)?.[0].toUpperCase() ?? '';
  return /^[A-Z]$/.test(first) ? first : '#';
}

/** The first entry of each run of index letters, in list order, for the letter rail. */
/** Universe name as shown on compact labels. */
export function universeLabel(universe: string): string {
  return universe === 'The Legend of Zelda' ? 'Zelda' : universe;
}

/** One-line song detail: universe, then artist and version when present. */
export function songMeta(entry: SongbookEntry): string {
  return [universeLabel(entry.universe), entry.artist, entry.version].filter(Boolean).join(' · ');
}

export function letterAnchors(entries: readonly SongbookEntry[]): LetterAnchor[] {
  const anchors: LetterAnchor[] = [];
  for (const entry of entries) {
    const letter = indexLetter(entry.title);
    if (anchors.at(-1)?.letter !== letter) anchors.push({ letter, id: entry.id });
  }
  return anchors;
}

export function filterSongbook(entries: readonly SongbookEntry[], options: {
  query?: string; category?: SongCategory; universe?: string; savedIds?: ReadonlySet<string>; onlySaved?: boolean;
  difficulty?: DifficultyLevel;
}): SongbookEntry[] {
  const words = normalizeSearch(options.query ?? '').split(' ').filter(Boolean);
  const candidates = entries.filter((entry) => {
    if (options.category && options.category !== 'All' && !entry.categories.includes(options.category)) return false;
    if (options.universe && entry.universe !== options.universe) return false;
    if (options.onlySaved && !options.savedIds?.has(entry.id)) return false;
    if (options.difficulty && entry.difficulty.level !== options.difficulty) return false;
    return true;
  });
  if (!words.length) return candidates;
  const searchable = (entry: SongbookEntry) => normalizeSearch([entry.title, entry.titleJa ?? '', entry.track.title, entry.track.titleJa ?? '', entry.track.subtitleJa ?? '', entry.universe, entry.artist ?? '', entry.version ?? '', ...entry.aliases].join(' '));
  const found = candidates.filter((entry) => matchesSearch(searchable(entry), words));
  // Typos are forgiven only when nothing matched, so they never reorder or pad a normal result.
  return found.length ? found : candidates.filter((entry) => matchesSearch(searchable(entry), words, true));
}

export interface UniverseOption { name: string; icon: ThreadIcon; count: number }
export interface UniverseGroup { category: EntryCategory; universes: UniverseOption[] }

const CATEGORY_ORDER: readonly EntryCategory[] = ['Games', 'Anime', 'Film', 'Pop', 'Classics', 'Other'];

/**
 * Universes grouped by category. Without a category each universe appears once, under
 * its primary (first) category; with one, only that category's universes are listed.
 */
export function listUniverses(entries: readonly SongbookEntry[], category: SongCategory = 'All'): UniverseGroup[] {
  const groups = new Map<EntryCategory, Map<string, UniverseOption>>();
  for (const entry of entries) {
    const home = category === 'All' ? entry.categories[0] : entry.categories.includes(category) ? category : undefined;
    if (!home) continue;
    const universes = groups.get(home) ?? new Map<string, UniverseOption>();
    groups.set(home, universes);
    const option = universes.get(entry.universe) ?? { name: entry.universe, icon: entry.universeIcon, count: 0 };
    option.count++;
    universes.set(entry.universe, option);
  }
  return CATEGORY_ORDER.filter(name => groups.has(name)).map(name => ({
    category: name,
    universes: [...groups.get(name)!.values()].sort((a, b) => a.name.localeCompare(b.name, 'en')),
  }));
}

/**
 * The Songbook list markup: the inside of the "Continue" shelf (null while filters hide the shelves)
 * and each element after it, one string per element.
 */
export interface ListMarkup { readonly resume: string | null; readonly rows: readonly string[] }
export type ListPatch = { readonly full: true } | { readonly full: false; readonly resume: boolean; readonly rows: readonly number[] };

/** The least that must be rewritten to turn the shown list into the next one. */
export function listPatch(shown: ListMarkup | null, next: ListMarkup): ListPatch {
  if (!shown || shown.rows.length !== next.rows.length || (shown.resume === null) !== (next.resume === null)) return { full: true };
  return { full: false, resume: shown.resume !== next.resume, rows: next.rows.flatMap((row, index) => row === shown.rows[index] ? [] : [index]) };
}
