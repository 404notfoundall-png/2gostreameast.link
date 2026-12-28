(function () {
  'use strict';
  var API_URL = 'https://gurux-proxy.404notfoundall.workers.dev';
  var CACHE_KEY = '2go_cache_v3';
  var EXTERNAL_WATCH = 'https://fmsports.universaltokenforall.st/watch2/watch.html';
  var SITE_ORIGIN = 'https://2gostreameast.link';
  var SPORTS = [
    { key: 'all',    label: 'ALL SPORTS',  icon: '🏆' },
    { key: 'soccer', label: 'SOCCER',      icon: '⚽' },
    { key: 'nfl',    label: 'NFL',         icon: '🏈' },
    { key: 'cfb',    label: 'NCAAF',       icon: '🏟️' },
    { key: 'ncaa',   label: 'NCAA',        icon: '🎓' },
    { key: 'nba',    label: 'NBA',         icon: '🏀' },
    { key: 'nhl',    label: 'NHL',         icon: '🏒' },
    { key: 'mlb',    label: 'MLB',         icon: '⚾' },
    { key: 'fight',  label: 'FIGHT',       icon: '🥊' },
    { key: 'motor',  label: 'F1',          icon: '🏎️' },
    { key: 'motogp', label: 'MotoGP',      icon: '🏍️' }
  ];
  var state = { events: [], days: [], selectedDay: null, sport: 'all', query: '', liveOnly: false, loaded: false, fetching: false, viewMode: 'grid' };
  var $ = function(s, r) { return (r || document).querySelector(s); };
  var $$ = function(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function(c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function cleanUrl(u) { var s = String(u || '').trim(); if (!s) return ''; if (s.indexOf('//') === 0) return 'https:' + s; if (s.indexOf('http://') === 0) return 'https://' + s.slice(7); return s; }
  function initials(n) { var p = String(n || '').trim().split(/\s+/).filter(Boolean); return p.length ? p.slice(0, 2).map(function(x) { return x.charAt(0); }).join('').toUpperCase() : '?'; }

  function watchHref(id) {
    return EXTERNAL_WATCH + '?id=' + encodeURIComponent(id) + '&from=' + encodeURIComponent(SITE_ORIGIN);
  }

  /* ═══ HOME ARTICLE ═══ */
  var HOME_ARTICLE = '<div class="article-intro-grid">' +
    '<div class="article-num-card"><span class="num">01</span><span class="badge">SPORTS OVERVIEW</span><h3>StreamEast – A Closer Look at the Sports That Shape Global Competition</h3><p><strong>StreamEast</strong> delivers free live sports streaming coverage across a wide range of popular competitions. Explore <strong>NBAstreams</strong>, <strong>NFLstreams</strong>, <strong>MLB</strong>, <strong>NHL</strong>, <strong>UFCstreams</strong>, <strong>BoxingStreams</strong>, <strong>MMAstreams</strong>, <strong>SoccerStreams</strong> and more, with HD sports streams and access to exciting matchups from around the world via <strong>Streameast Schedule</strong>, <strong>Buff streams</strong>, <strong>Crackstreams</strong>, <strong>Methstreams</strong>, <strong>Totalsportek</strong> and <strong>Sportsurge</strong>.</p></div>' +
    '<div class="article-num-card"><span class="num">02</span><span class="badge">FIXTURES</span><h3>StreamEast – Discovering Upcoming Games, Fixtures and Championship Events</h3><p>Find your way through the sporting calendar with organized event listings and dedicated competition sections. Different disciplines follow their own schedules, seasonal structures and championship pathways. <strong>StreamEast Schedule</strong> brings these areas together so visitors can explore <strong>RedditSoccer</strong>, <strong>RedditStreams</strong>, <strong>NBAbite</strong>, <strong>NFLbite</strong> and <strong>Totalsportek</strong> fixtures alongside <strong>Buffstreams</strong> and <strong>Crackstreams</strong> options.</p></div>' +
    '<div class="article-num-card"><span class="num">03</span><span class="badge">DISCIPLINES</span><h3>StreamEast – Inside the Different Disciplines of Professional Athletics</h3><p>Professional competition takes many forms, ranging from coordinated team performances to individual sporting challenges. Some disciplines revolve around tactical formations, shared responsibilities and collective execution, while others reward precision, endurance and individual preparation. <strong>StreamEast</strong> introduces these contrasting formats through dedicated sections including <strong>NCAA</strong>, <strong>CFB</strong>, <strong>Formula 1</strong> and <strong>MotoGP</strong>.</p></div>' +
    '<div class="article-num-card"><span class="num">04</span><span class="badge">SEASONS</span><h3>StreamEast – Tracking Seasonal Leagues and International Championship Campaigns</h3><p>The sporting year is filled with league campaigns, qualifying competitions, cup encounters and title-deciding tournaments. Professional organizations arrange their events according to individual calendars. <strong>Streameast Schedule</strong> groups available event information into recognizable sports sections, helping visitors navigate domestic competitions, international fixtures and major championship programmes across <strong>NBA</strong>, <strong>NFL</strong>, <strong>NCAA</strong> and <strong>CFB</strong>.</p></div>' +
    '<div class="article-num-card"><span class="num">05</span><span class="badge">RULES</span><h3>StreamEast – Learning How Popular Sports Differ in Rules and Gameplay</h3><p>Each discipline introduces a unique combination of regulations, playing techniques and competitive objectives. Basketball revolves around possession, court movement and scoring. American football uses structured offensive drives. Baseball combines pitching with batting. Hockey demands rapid skating. Boxing and mixed martial arts require striking, movement and grappling abilities. <strong>StreamEast</strong> provides dedicated categories for exploring these environments.</p></div>' +
    '</div>' +

    '<div class="article-big-card"><h2>StreamEast – Ten Major Sporting Categories Worth Exploring</h2><p>The professional sports landscape includes iconic franchises, international associations, celebrated athletes and highly competitive tournaments. <strong>StreamEast</strong> organizes ten prominent sporting areas into dedicated sections — covering <strong>NFL</strong>, <strong>NBA</strong>, <strong>MLB</strong>, <strong>NHL</strong>, <strong>UFC &amp; MMA</strong>, <strong>Soccer</strong>, <strong>NCAA</strong>, <strong>CFB</strong>, <strong>Formula 1</strong> and <strong>MotoGP</strong>. Explore their league structures, seasonal formats, participating teams and upcoming event information across <strong>Buff streams</strong>, <strong>Crackstreams</strong>, <strong>Methstreams</strong>, <strong>RedditSoccer</strong>, <strong>RedditStreams</strong>, <strong>NBAstreams</strong>, <strong>NFLstreams</strong>, <strong>NBAbite</strong>, <strong>NFLbite</strong>, <strong>Totalsportek</strong> and <strong>Sportsurge</strong>.</p></div>' +

    '<div class="article-grid-6 article-grid-10">' +
    '<div class="cat-card"><span class="cat-badge">NFL</span><h3>NFL – Conference Rivalries, Franchise Competition and the Road to the Super Bowl</h3><p>The National Football League brings together 32 franchises across the AFC and NFC. Both conferences contain four divisions, establishing a competitive structure built around regional rivalries and regular-season encounters. <strong>StreamEast</strong> features <strong>NFLstreams</strong> event information and available free live sports streaming selections, alongside details about participating organizations and upcoming fixtures. Fans searching <strong>NFLbite</strong> and <strong>RedditStreams</strong> often rely on this board for local kick-off times.</p></div>' +
    '<div class="cat-card"><span class="cat-badge">NBA</span><h3>NBA – Basketball Franchises, Conference Battles and the Championship Chase</h3><p>Thirty professional franchises participate in the National Basketball Association, competing within its Eastern and Western Conference structure. Regular-season results influence team rankings and determine their routes toward postseason participation. <strong>StreamEast</strong> provides <strong>NBAstreams</strong> event details and available free live basketball streaming selections, including information about scheduled games and competing clubs. <strong>NBAbite</strong> and <strong>NBAbites</strong> searches are closely connected to this section.</p></div>' +
    '<div class="cat-card"><span class="cat-badge">MLB</span><h3>MLB – Diamond Action, American League and National League Championship Contests</h3><p>Major League Baseball is structured around the American League and National League. Its extensive season places professional organizations in a demanding series of fixtures involving pitching rotations, offensive production, defensive execution and tactical substitutions. <strong>StreamEast</strong> covers baseball competition information and available free live <strong>MLBstreams</strong> selections. Teams that satisfy postseason qualification requirements advance into the championship bracket.</p></div>' +
    '<div class="cat-card"><span class="cat-badge">NHL</span><h3>NHL – Fast-Paced Hockey Competition and the Pursuit of the Stanley Cup</h3><p>The National Hockey League features 32 franchises competing across North America. Its demanding schedule places a premium on skating acceleration, passing precision, defensive awareness and reliable goaltending. <strong>StreamEast</strong> offers <strong>NHLstreams</strong> event information and available free live hockey streaming selections, with details about scheduled encounters and participating franchises. Successful teams earn postseason positions and enter a series-based playoff structure.</p></div>' +
    '<div class="cat-card"><span class="cat-badge">UFC &amp; MMA</span><h3>UFC &amp; MMA – Fight Night Schedules, Elite Athletes and Championship Showdowns</h3><p>Mixed martial arts combines multiple fighting disciplines, including boxing, wrestling, kickboxing and submission grappling. Competitors are assigned to specific weight classes and participate under established professional regulations. <strong>StreamEast</strong> features <strong>UFCstreams</strong>, <strong>MMAstreams</strong>, <strong>BoxingStreams</strong> and <strong>BoxLive</strong> event information alongside available free live fight streaming selections. <strong>Sportsurge</strong> and <strong>Methstreams</strong> searches often complement these cards.</p></div>' +
    '<div class="cat-card"><span class="cat-badge">SOCCER</span><h3>Soccer – Global Club Football, National Squads and International Tournament Action</h3><p>Association football connects professional clubs and national representatives through competitions hosted across numerous countries. Domestic leagues determine seasonal positions, knockout cups introduce elimination rounds and continental tournaments bring together qualifying organizations. <strong>StreamEast</strong> includes <strong>SoccerStreams</strong>, <strong>RedditSoccer</strong>, <strong>RedditStreams</strong> and <strong>Buff streams</strong> event information alongside available free live football streaming selections.</p></div>' +
    '<div class="cat-card"><span class="cat-badge">NCAA</span><h3>NCAA – College Sports, March Madness and National Championship Action</h3><p>The National Collegiate Athletic Association oversees a wide range of intercollegiate sports across the United States. Basketball tournaments, football bowl games, baseball regionals and other championships draw massive audiences every season. <strong>StreamEast</strong> tracks <strong>NCAAstreams</strong>, <strong>NCAA basketball</strong> and college sports schedules with local start times and multi-source watch pages. <strong>Streameast Schedule</strong> and <strong>Crackstreams</strong> followers can filter the board by NCAA events.</p></div>' +
    '<div class="cat-card"><span class="cat-badge">CFB</span><h3>CFB – College Football, Conference Championships and Bowl Season</h3><p>College football (CFB) features powerhouse programs, conference rivalries and postseason bowl games across the United States. Regular-season matchups determine divisional standings and playoff qualification. <strong>StreamEast</strong> provides <strong>CFBstreams</strong> and <strong>NCAAFstreams</strong> event information alongside available free live college football streaming selections. Fans searching <strong>RedditStreams</strong> and <strong>Buffstreams</strong> for CFB fixtures can rely on this section for local kick-off times.</p></div>' +
    '<div class="cat-card"><span class="cat-badge">FORMULA 1</span><h3>Formula 1 – Grand Prix Racing, Qualifying Sessions and Championship Points</h3><p>Formula 1 features international circuits where drivers and constructors collect championship points through qualifying sessions and Grand Prix races. Technical development, race strategy and coordinated team operations combine with individual driving skill. <strong>StreamEast</strong> covers <strong>Formula 1</strong>, <strong>F1streams</strong> and Grand Prix schedules with local start times, multi-source watch pages and race-weekend coverage. <strong>Totalsportek</strong> and <strong>Sportsurge</strong> followers can filter the board by motorsport events.</p></div>' +
    '<div class="cat-card"><span class="cat-badge">MOTOGP</span><h3>MotoGP – Elite Motorcycle Racing, Grand Prix Weekends and Championship Battles</h3><p>MotoGP brings elite motorcycle competitors together across a demanding calendar of racing venues worldwide. Race weekends include practice sessions, qualifying and the main Grand Prix race, with points awarded toward the championship standings. <strong>StreamEast</strong> tracks <strong>MotoGPstreams</strong> and MotoGP event information alongside available free live motorsport streaming selections. <strong>Methstreams</strong> and <strong>Crackstreams</strong> searches often complement this section.</p></div>' +
    '</div>' +

    '<div class="article-table-wrap"><table><thead><tr><th>Coverage Category</th><th>Information You Can Explore</th></tr></thead><tbody>' +
    '<tr><td>Game and Event Listings</td><td>Check fixture announcements, competition dates, team pairings and related event selections for <strong>NBA</strong>, <strong>NFL</strong>, <strong>NCAA</strong>, <strong>CFB</strong>, <strong>MLB</strong>, <strong>NHL</strong>, <strong>UFC</strong>, <strong>Soccer</strong>, <strong>Formula 1</strong> and <strong>MotoGP</strong>.</td></tr>' +
    '<tr><td>Professional Organizations</td><td>Learn about league memberships, franchise divisions, club structures and competing associations across <strong>NBAbite</strong>, <strong>NFLbite</strong>, <strong>Totalsportek</strong>, <strong>Sportsurge</strong> and related sports directories.</td></tr>' +
    '<tr><td>Combat Sports Programme</td><td>Explore fight announcements, athlete profiles, divisional contests and championship matchups — including <strong>UFCstreams</strong>, <strong>MMAstreams</strong>, <strong>BoxingStreams</strong> and <strong>BoxLive</strong>.</td></tr>' +
    '<tr><td>Worldwide Tournament Coverage</td><td>Browse international championships, cross-border competitions, regional events and seasonal tournaments — including <strong>RedditSoccer</strong>, <strong>RedditStreams</strong>, <strong>NBAstreams</strong> and <strong>NFLstreams</strong> coverage.</td></tr>' +
    '</tbody></table></div>' +

    '<div class="article-big-card"><h2>StreamEast – One Place to Explore Professional Sports and Competition Schedules</h2><p>Every sporting association follows its own administrative structure, tournament regulations and seasonal timetable. <strong>StreamEast</strong> brings these different competition formats into a categorized online directory. Visitors can navigate major American leagues, international football events, college sports, professional fighting disciplines and motorsport championships through separate sports sections. <strong>Buff streams</strong>, <strong>Crackstreams</strong>, <strong>Methstreams</strong>, <strong>RedditSoccer</strong>, <strong>RedditStreams</strong>, <strong>NBAstreams</strong>, <strong>NFLstreams</strong>, <strong>NBAbite</strong>, <strong>NFLbite</strong>, <strong>Totalsportek</strong> and <strong>Sportsurge</strong> visitors can all use the same daily board.</p></div>' +

    '<div class="article-big-card"><h2>StreamEast – Answers to Common Questions About Sports and Events</h2></div>' +
    '<div class="faq-grid">' +
    '<div class="faq-card"><span class="faq-tag">01 / SPORTS CATEGORIES</span><h4>Which professional sporting disciplines can visitors browse?</h4><p><strong>StreamEast</strong> features several widely followed areas of professional athletics, including basketball, American football, baseball, ice hockey, soccer, college sports, combat sports and motorsport. Its dedicated sections cover <strong>NBA</strong>, <strong>NFL</strong>, <strong>MLB</strong>, <strong>NHL</strong>, <strong>NCAA</strong>, <strong>CFB</strong>, <strong>UFC</strong>, <strong>Boxing</strong>, <strong>MMA</strong>, <strong>Soccer</strong>, <strong>Formula 1</strong> and <strong>MotoGP</strong>.</p></div>' +
    '<div class="faq-card"><span class="faq-tag">02 / STREAMING EXPERIENCE</span><h4>Why might playback behave differently between sporting events?</h4><p>Streaming performance depends on several technical conditions, including source availability, network speed, browser support and device capabilities. Video resolution and playback controls can also differ between individual players. <strong>StreamEast</strong> visitors can examine the options available within each supported player to understand its playback features.</p></div>' +
    '<div class="faq-card"><span class="faq-tag">03 / FOOTBALL STRUCTURE</span><h4>How do NFL franchises qualify for the Super Bowl?</h4><p>NFL competition begins with 32 franchises divided between the AFC and NFC, with each conference containing four divisions. Regular-season results establish team standings and postseason qualification positions. Eligible organizations enter the playoff tournament and compete through elimination rounds. <strong>NFLstreams</strong> and <strong>NFLbite</strong> followers can track these fixtures on <strong>StreamEast</strong>.</p></div>' +
    '<div class="faq-card"><span class="faq-tag">04 / NBA PLAYOFFS</span><h4>What determines the teams that compete in the NBA Finals?</h4><p>NBA franchises build their seasonal records through regular-season games against conference opponents. Once the Eastern and Western Conference champions are established, both teams advance to the NBA Finals to compete for the league title. <strong>NBAstreams</strong> and <strong>NBAbite</strong> users can follow this route.</p></div>' +
    '<div class="faq-card"><span class="faq-tag">05 / MLB CHAMPIONSHIP</span><h4>How does Major League Baseball establish its annual champion?</h4><p>MLB determines postseason participants through regular-season performance. The American League and National League each produce a champion through their respective postseason paths. Those two representatives then compete in the World Series, which determines the season\'s MLB champion.</p></div>' +
    '<div class="faq-card"><span class="faq-tag">06 / HOCKEY FINALS</span><h4>How does a franchise earn the Stanley Cup?</h4><p>The Stanley Cup is presented to the franchise that wins the NHL postseason tournament. Teams must first secure eligibility for the playoffs before progressing through successive competitive series. <strong>StreamEast</strong> includes information about <strong>NHLstreams</strong> fixtures, participating organizations and important stages of the championship competition.</p></div>' +
    '<div class="faq-card"><span class="faq-tag">07 / FIGHTING DISCIPLINES</span><h4>What techniques form the foundation of modern MMA?</h4><p>Mixed martial arts draws from several established combat disciplines. Boxing and kickboxing contribute striking techniques, while wrestling introduces takedowns and positional control. Brazilian jiu-jitsu adds ground transitions and submission methods. <strong>StreamEast</strong> covers <strong>UFCstreams</strong>, <strong>MMAstreams</strong> and <strong>BoxingStreams</strong> event details.</p></div>' +
    '<div class="faq-card"><span class="faq-tag">08 / GLOBAL FOOTBALL</span><h4>How are domestic soccer competitions different from international events?</h4><p>Domestic soccer competitions generally involve clubs participating in a national league or cup structure. International football may involve national teams representing their countries or professional clubs competing across national borders. <strong>StreamEast</strong> covers selected <strong>SoccerStreams</strong> and <strong>RedditSoccer</strong> fixtures.</p></div>' +
    '<div class="faq-card"><span class="faq-tag">09 / COLLEGE SPORTS</span><h4>How do NCAA and CFB schedules work?</h4><p>NCAA oversees a wide range of intercollegiate sports, while CFB (College Football) features conference rivalries and bowl games. Regular-season matchups determine divisional standings and playoff qualification. <strong>StreamEast</strong> tracks <strong>NCAAstreams</strong> and <strong>CFBstreams</strong> schedules with local start times and multi-source watch pages.</p></div>' +
    '<div class="faq-card"><span class="faq-tag">10 / MOTORSPORT</span><h4>What is the difference between Formula 1 and MotoGP?</h4><p>Formula 1 features international circuits where drivers and constructors collect championship points through qualifying sessions and Grand Prix races. MotoGP brings elite motorcycle competitors together across a demanding calendar of racing venues. <strong>StreamEast</strong> tracks both <strong>Formula 1</strong> and <strong>MotoGP</strong> schedules with local start times.</p></div>' +
    '</div>' +

    '<div class="article-big-card"><h2>StreamEast – A Wider Perspective on Today\'s Professional Sports Landscape</h2><p><strong>StreamEast</strong> brings multiple sporting communities together through an organized directory of professional leagues, international events and competitive disciplines. Its categories span team-based championships, individual athletic contests and major football tournaments. Visitors can move between different sports sections to discover participating organizations, explore forthcoming fixtures and review available free sports streaming selections. From <strong>Streameast Schedule</strong> and <strong>Buff streams</strong> to <strong>Crackstreams</strong>, <strong>Methstreams</strong>, <strong>RedditSoccer</strong>, <strong>RedditStreams</strong>, <strong>NBAstreams</strong>, <strong>NFLstreams</strong>, <strong>NBAbite</strong>, <strong>NFLbite</strong>, <strong>Totalsportek</strong> and <strong>Sportsurge</strong>, the board keeps every event in one clean, mobile-friendly view.</p></div>';

  function renderHomeArticle() {
    var box = document.getElementById('homeStaticArticle');
    if (box) box.innerHTML = HOME_ARTICLE;
  }

  function normaliseApi(payload) {
    var groups = [];
    if (Array.isArray(payload && payload.groups)) groups = payload.groups;
    else if (Array.isArray(payload && payload.events)) groups = [{ events: payload.events }];
    else if (Array.isArray(payload)) groups = [{ events: payload }];
    var out = [], seen = {};
    groups.forEach(function(group, gi) {
      var events = Array.isArray(group && group.events) ? group.events : [];
      events.forEach(function(e, ei) {
        var id = String((e && (e.id || e.eventId)) || ('event-' + gi + '-' + ei));
        if (seen[id]) return; seen[id] = true;
        var away = (e && (e.away || e.awayTeam || e.teamOne)) || '';
        var home = (e && (e.home || e.homeTeam || e.teamTwo)) || '';
        var title = (e && (e.title || e.name)) || [away, home].filter(Boolean).join(' at ') || 'Live Event';
        var startsAt = (e && (e.startsAt || e.startTime || e.dateTime || e.date)) || '';
        var startMs = startsAt ? Date.parse(startsAt) : 0;
        var sources = Array.isArray(e && e.sources) ? e.sources.map(function(s) { return { name: (s && s.name) || 'Stream', url: cleanUrl(s && s.url), isPrimary: !!(s && s.isPrimary) }; }) : [];
        out.push({ raw: e || {}, id: id, away: away, home: home, title: title, startsAt: startsAt, startMs: isNaN(startMs) ? 0 : startMs, startDate: (!isNaN(startMs) && startMs) ? new Date(startMs) : null, status: String((e && e.status) || ''), league: (e && e.league) || (group && (group.league || group.label)) || (e && e.category) || (group && group.category) || 'Sports', category: (e && e.category) || (group && group.category) || '', leagueIcon: cleanUrl((e && e.leagueIcon) || (group && group.leagueIcon) || ''), awayBadge: cleanUrl((e && (e.awayBadge || e.teamOneLogo)) || ''), homeBadge: cleanUrl((e && (e.homeBadge || e.teamTwoLogo)) || ''), embedBase: cleanUrl((e && e.embedBase) || ''), sources: sources, viewers: Number((e && e.viewers) || 0), order: gi * 10000 + ei });
      });
    });
    return out;
  }

  function sportOf(e) {
    var s = ((e.category || '') + ' ' + (e.league || '') + ' ' + (e.title || '')).toLowerCase();
    if (/\bnfl\b/.test(s)) return 'nfl';
    if (/(college football|ncaaf|\bcfb\b)/.test(s)) return 'cfb';
    if (/(\bncaa\b|march madness|college basketball)/.test(s)) return 'ncaa';
    if (/(\bnba\b|wnba|basketball|ncaab)/.test(s)) return 'nba';
    if (/(\bnhl\b|hockey)/.test(s)) return 'nhl';
    if (/(\bmlb\b|baseball|world series)/.test(s)) return 'mlb';
    if (/(ufc|mma|boxing|fight|combat)/.test(s)) return 'fight';
    if (/motogp/.test(s)) return 'motogp';
    if (/(formula|f1|nascar|indycar|grand prix)/.test(s)) return 'motor';
    if (/(soccer|football|uefa|fifa|premier league|la liga|serie a|bundesliga|ligue 1|mls|champions league|europa|conference league|copa|eredivisie)/.test(s)) return 'soccer';
    return 'other';
  }

  function isLiveEvent(e) {
    var st = String(e.status || '').toLowerCase();
    if (/(postponed|cancel|susp)/.test(st)) return false;
    if (/(live|in[ -]?progress|halftime|half-time|1st|2nd|3rd|4th|q[1-4]|ot)/.test(st)) return true;
    if (/(final|ended|full[ -]?time|ft\b)/.test(st)) return false;
    if (!e.startMs) return false;
    var now = Date.now();
    return now >= e.startMs - 300000 && now <= e.startMs + 10800000;
  }

  function statusOf(e) {
    var st = String(e.status || '').toLowerCase();
    if (/postponed/.test(st)) return { cls: '', text: 'POSTPONED', isLive: false };
    if (/cancel/.test(st)) return { cls: '', text: 'CANCELLED', isLive: false };
    if (isLiveEvent(e)) return { cls: 'live', text: 'LIVE', isLive: true };
    if (/(final|ended|full[ -]?time)/.test(st)) return { cls: 'final', text: 'FINAL', isLive: false };
    if (!e.startMs) return { cls: '', text: 'SCHEDULED', isLive: false };
    var now = Date.now(), diff = e.startMs - now;
    if (diff <= 0 && now <= e.startMs + 10800000) return { cls: 'live', text: 'LIVE', isLive: true };
    if (diff <= 0) return { cls: 'final', text: 'ENDED', isLive: false };
    if (diff < 3600000) return { cls: 'soon', text: 'In ' + Math.max(1, Math.round(diff / 60000)) + 'm', isLive: false };
    if (diff < 86400000) return { cls: 'soon', text: 'In ' + Math.round(diff / 3600000) + 'h', isLive: false };
    return { cls: '', text: 'SCHEDULED', isLive: false };
  }

  function pad(n) { return String(n).padStart(2, '0'); }
  function dayKeyOf(e) { return e.startDate ? e.startDate.getFullYear() + '-' + pad(e.startDate.getMonth() + 1) + '-' + pad(e.startDate.getDate()) : ''; }
  function dayKeyFromDate(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dayLabel(k) {
    if (!k) return 'TBD';
    var today = dayKeyFromDate(new Date()), y = new Date(), t = new Date();
    y.setDate(y.getDate() - 1); t.setDate(t.getDate() + 1);
    if (k === today) return 'Today';
    if (k === dayKeyFromDate(y)) return 'Yesterday';
    if (k === dayKeyFromDate(t)) return 'Tomorrow';
    var d = new Date(k + 'T12:00:00');
    return isNaN(d.getTime()) ? k : d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  }
  function etTime(e) { if (!e.startDate) return 'TBD'; return e.startDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'America/New_York' }); }
  function etDateTime(e) { if (!e.startDate) return ''; return e.startDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' }); }

  function matchCardHtml(e) {
    var st = statusOf(e), href = watchHref(e.id);
    var away = e.away || 'Away Team', home = e.home || 'Home Team';
    var dateStr = etDateTime(e);
    var dateShort = dateStr ? dateStr.replace(',', '').toUpperCase() : '';
    if (dateShort.length > 14) dateShort = dateShort.slice(0, 13) + '…';
    var statusBadge = '';
    if (st.isLive) statusBadge = '<span class="mc-status live">● LIVE</span>';
    else if (st.cls === 'soon') statusBadge = '<span class="mc-status soon">' + esc(st.text) + '</span>';
    else statusBadge = '<span class="mc-status">' + esc(st.text) + '</span>';

    function teamBlock(name, badge) {
      var logo = badge
        ? '<span class="mc-logo"><img src="' + esc(badge) + '" alt="' + esc(name) + '" loading="lazy" onerror="this.style.display=\'none\'"></span>'
        : '<span class="mc-logo"><span class="mc-initials">' + esc(initials(name)) + '</span></span>';
      return '<div class="mc-team">' + logo + '<span class="mc-name">' + esc(name) + '</span></div>';
    }

    return '<article class="match-card' + (st.isLive ? ' is-live' : '') + '">' +
      '<div class="mc-top">' +
        '<span class="mc-league"><span class="mc-dot">' + esc((e.league || 'S').charAt(0)) + '</span>' + esc(e.league || 'Sports') + '</span>' +
        '<span class="mc-right">' + statusBadge + '<span class="mc-time">ET ' + esc(etTime(e)) + '</span></span>' +
      '</div>' +
      '<div class="mc-body">' +
        teamBlock(away, e.awayBadge) +
        '<div class="mc-mid"><span class="mc-vs"><span>VS</span></span><span class="mc-date">' + esc(dateShort) + '</span></div>' +
        teamBlock(home, e.homeBadge) +
      '</div>' +
      '<div class="mc-foot">' +
        '<span class="mc-hd"><span class="mc-hd-dot"></span>HD STREAM</span>' +
        '<a class="mc-watch" href="' + esc(href) + '" target="_blank" rel="noopener">WATCH LIVE <span class="mc-watch-arrow">→</span></a>' +
      '</div>' +
    '</article>';
  }

  function eventMatchesSport(e, s) { if (s === 'all') return true; if (s === 'live') return isLiveEvent(e); return sportOf(e) === s; }
  function eventMatchesQuery(e, q) { if (!q) return true; return [e.title, e.away, e.home, e.league, e.category].join(' ').toLowerCase().indexOf(q) !== -1; }
  function dayEvents() { return state.events.filter(function(e) { return dayKeyOf(e) === state.selectedDay; }); }
  function selectedEvents() { var q = state.query.trim().toLowerCase(); return dayEvents().filter(function(e) { return eventMatchesSport(e, state.sport) && (!state.liveOnly || isLiveEvent(e)) && eventMatchesQuery(e, q); }); }

  function ensureSelectedDay() {
    var days = [];
    state.events.forEach(function(e) { var d = dayKeyOf(e); if (d && days.indexOf(d) === -1) days.push(d); });
    days.sort();
    var today = dayKeyFromDate(new Date());
    if (!state.selectedDay || days.indexOf(state.selectedDay) === -1) state.selectedDay = days.indexOf(today) !== -1 ? today : (days[0] || today);
    state.days = days.indexOf(today) === -1 ? days.concat(today).sort() : days.slice();
  }
  function renderDays() { var s = $('#daySelect'); if (!s) return; var days = (state.days && state.days.length) ? state.days : [dayKeyFromDate(new Date())]; s.innerHTML = days.map(function(d) { return '<option value="' + esc(d) + '"' + (d === state.selectedDay ? ' selected' : '') + '>' + esc(dayLabel(d)) + '</option>'; }).join(''); }

  function renderPills() {
    var box = $('#sportPills'); if (!box) return;
    var list = dayEvents();
    box.innerHTML = SPORTS.map(function(sp) {
      var count = list.filter(function(e) { return eventMatchesSport(e, sp.key); }).length;
      return '<button type="button" class="pill' + (state.sport === sp.key ? ' is-active' : '') + '" data-sport="' + esc(sp.key) + '">' + esc(sp.icon) + ' ' + esc(sp.label) + ' <span class="pill-count">' + count + '</span></button>';
    }).join('');
  }

  function applyViewMode() {
    var sl = $('#scheduleList'), gv = $('#gridViewBtn'), lv = $('#listViewBtn');
    if (!sl) return;
    sl.classList.toggle('list-view', state.viewMode === 'list');
    sl.classList.toggle('grid-view', state.viewMode === 'grid');
    if (gv) gv.classList.toggle('is-active', state.viewMode === 'grid');
    if (lv) lv.classList.toggle('is-active', state.viewMode === 'list');
  }

  function renderBoard() {
    var box = $('#scheduleList'); if (!box) return;
    applyViewMode();
    var list = selectedEvents();
    var liveBadge = $('#liveCountBadge'), liveTotal = dayEvents().filter(isLiveEvent).length;
    if (liveBadge) liveBadge.textContent = liveTotal + ' LIVE MATCHES';
    if (!list.length) { box.innerHTML = '<div class="empty-state"><strong>No matches found</strong>Try another day, clear the search or choose a different sport.</div>'; return; }

    var groups = [], map = {};
    list.forEach(function(e) { var k = e.league || 'Sports'; if (!map[k]) { map[k] = { league: k, events: [] }; groups.push(map[k]); } map[k].events.push(e); });
    groups.sort(function(a, b) { var al = a.events.some(isLiveEvent) ? 1 : 0, bl = b.events.some(isLiveEvent) ? 1 : 0; if (al !== bl) return bl - al; return Math.min.apply(null, a.events.map(function(e) { return e.startMs || 0; })) - Math.min.apply(null, b.events.map(function(e) { return e.startMs || 0; })); });

    box.innerHTML = groups.map(function(g) {
      var events = g.events.slice().sort(function(a, b) { return (isLiveEvent(a) ? 0 : 1) - (isLiveEvent(b) ? 0 : 1) || ((a.startMs || 0) - (b.startMs || 0)); });
      var liveCount = events.filter(isLiveEvent).length;
      return '<section class="league-section">' +
        '<div class="league-head-row">' +
          '<span class="lh-icon">' + esc(sportIconFor(g.league)) + '</span>' +
          '<h3>' + esc(g.league) + '</h3>' +
          '<span class="lh-line"></span>' +
          '<span class="lh-count">' + events.length + ' MATCHES' + (liveCount ? ' · ' + liveCount + ' LIVE' : '') + '</span>' +
        '</div>' +
        '<div class="match-grid">' + events.map(matchCardHtml).join('') + '</div>' +
      '</section>';
    }).join('');
  }

  function sportIconFor(league) {
    var s = String(league || '').toLowerCase();
    if (/nfl|ncaaf|cfb|football/.test(s)) return '🏈';
    if (/ncaa|college/.test(s)) return '🎓';
    if (/nba|basketball|wnba/.test(s)) return '🏀';
    if (/nhl|hockey/.test(s)) return '🏒';
    if (/mlb|baseball/.test(s)) return '⚾';
    if (/ufc|mma|boxing|fight/.test(s)) return '🥊';
    if (/motogp|motorcycle/.test(s)) return '🏍️';
    if (/formula|f1|nascar|indycar/.test(s)) return '🏎️';
    if (/soccer|premier|liga|serie|bundesliga|ligue|mls|uefa|champions|europa|copa/.test(s)) return '⚽';
    return '🏆';
  }

  function updateHeader() {
    var list = dayEvents(), live = list.filter(isLiveEvent).length;
    var hg = $('#heroGames'), hl = $('#heroLive'), hs = $('#heroSports');
    if (hg) hg.textContent = String(list.length);
    if (hl) hl.textContent = String(live);
    if (hs) { var sp = {}; list.forEach(function(e) { sp[sportOf(e)] = true; }); hs.textContent = String(Object.keys(sp).length || 10); }
    var sd = $('#scheduleDate');
    if (sd) { var d = state.selectedDay ? new Date(state.selectedDay + 'T12:00:00') : new Date(); sd.textContent = d.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase(); }
  }

  function renderAll() {
    if (!$('#scheduleList')) return;
    ensureSelectedDay(); renderDays(); renderPills(); renderBoard(); updateHeader();
    $$('.nav-link[data-nav-sport]').forEach(function(l) { var k = l.getAttribute('data-nav-sport'); l.classList.toggle('is-active', (k === state.sport && !state.liveOnly) || (k === 'live' && state.liveOnly)); });
  }

  function readCache() { try { var raw = localStorage.getItem(CACHE_KEY); if (!raw) return null; var p = JSON.parse(raw); return p && p.data ? p : null; } catch (e) { return null; } }
  function writeCache(payload) { try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: payload })); } catch (e) {} }
  function fetchSchedule() { return fetch(API_URL + '?t=' + Date.now(), { cache: 'no-store' }).then(function(res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); }); }

  function loadHome() {
    var box = $('#scheduleList'); if (!box || state.fetching) return;
    if (!state.loaded) { var c = readCache(); if (c && c.data) { state.events = normaliseApi(c.data); state.loaded = true; renderAll(); } }
    state.fetching = true;
    fetchSchedule().then(function(payload) { writeCache(payload); state.events = normaliseApi(payload); state.loaded = true; renderAll(); }).catch(function() { if (!state.loaded) box.innerHTML = '<div class="empty-state"><strong>Could not load the schedule</strong>Please press Refresh in a moment.</div>'; }).then(function() { state.fetching = false; });
  }

  function bindHomeEvents() {
    var search = $('#searchInput'), day = $('#daySelect'), live = $('#liveToggle'), refresh = $('#refreshBtn'), pills = $('#sportPills');
    if (search) search.addEventListener('input', function(e) { state.query = e.target.value || ''; renderBoard(); });
    if (day) day.addEventListener('change', function(e) { state.selectedDay = e.target.value; renderBoard(); renderPills(); updateHeader(); });
    if (live) live.addEventListener('change', function(e) { state.liveOnly = !!e.target.checked; renderBoard(); updateHeader(); });
    if (refresh) refresh.addEventListener('click', function() { refresh.classList.add('is-loading'); loadHome().then(function() { refresh.classList.remove('is-loading'); }); });
    if (pills) pills.addEventListener('click', function(e) { var t = e.target.closest('[data-sport]'); if (!t) return; state.sport = t.getAttribute('data-sport'); renderPills(); renderBoard(); updateHeader(); });
    $$('.nav-link[data-nav-sport]').forEach(function(l) {
      l.addEventListener('click', function(e) {
        e.preventDefault();
        var k = l.getAttribute('data-nav-sport');
        state.sport = (k === 'live') ? 'all' : k;
        state.liveOnly = (k === 'live');
        renderPills(); renderBoard(); updateHeader();
        $$('.nav-link[data-nav-sport]').forEach(function(x) { x.classList.toggle('is-active', x === l); });
      });
    });
    var gv = $('#gridViewBtn'), lv = $('#listViewBtn');
    if (gv) gv.addEventListener('click', function() { state.viewMode = 'grid'; applyViewMode(); });
    if (lv) lv.addEventListener('click', function() { state.viewMode = 'list'; applyViewMode(); });
    applyViewMode();
  }

  function updateClock() {
    var now = new Date();
    var et = new Date(now.toLocaleString('en-US', { timeZone: 'America/New_York' }));
    var h = et.getHours(), m = pad(et.getMinutes()), s = pad(et.getSeconds());
    var ampm = h >= 12 ? 'PM' : 'AM'; h = h % 12; if (h === 0) h = 12;
    var c = $('#etClock'); if (c) c.textContent = pad(h) + ':' + m + ':' + s + ' ' + ampm;
    var d = $('#etDate'); if (d) d.textContent = et.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  function initCommon() {
    var y = $('#year'); if (y) y.textContent = String(new Date().getFullYear());
    document.addEventListener('click', function(e) {
      var b = e.target.closest('[data-close-ad]'); if (!b) return;
      var ad = b.closest('[data-ad]'); if (ad) ad.classList.add('ad-block-hidden');
      var fl = b.closest('.ad-floating'); if (fl) { fl.classList.add('is-hidden'); document.body.classList.add('has-ad-closed'); }
    });
    updateClock(); setInterval(updateClock, 1000);
  }

  function boot() { initCommon(); renderHomeArticle(); bindHomeEvents(); loadHome(); setInterval(loadHome, 60000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
