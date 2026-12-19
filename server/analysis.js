'use strict';

// Pure statistical calculations. This module never invents missing values:
// a metric is null when the source sample does not contain enough observations.
const avg = values => values.length ? Number((values.reduce((a,b)=>a+b,0)/values.length).toFixed(2)) : null;
const pct = (yes, total) => total ? Number((100*yes/total).toFixed(1)) : null;
const finite = v => Number.isFinite(Number(v)) && v !== null && v !== undefined;

function summarize(matches) {
  const n = matches.length;
  const ht = matches.filter(m => finite(m.homeHtGoals) && finite(m.awayHtGoals));
  const full = matches.filter(m => finite(m.homeGoals) && finite(m.awayGoals));
  const second = matches.filter(m => finite(m.homeHtGoals) && finite(m.awayHtGoals) && finite(m.homeGoals) && finite(m.awayGoals));
  const metric = key => matches.map(m => m[key]).filter(finite).map(Number);
  const corners = metric('corners'), cards = metric('cards'), shots = metric('shots'), shotsOnTarget = metric('shotsOnTarget'), fouls = metric('fouls');
  return {
    matches:n,
    goals:{scored:avg(full.map(m=>m.teamGoals)),conceded:avg(full.map(m=>m.opponentGoals)),total:avg(full.map(m=>Number(m.homeGoals)+Number(m.awayGoals)))},
    firstHalf:{scored:avg(ht.map(m=>m.teamHtGoals)),conceded:avg(ht.map(m=>m.opponentHtGoals)),over05Pct:pct(ht.filter(m=>Number(m.homeHtGoals)+Number(m.awayHtGoals)>0).length,ht.length)},
    secondHalf:{scored:avg(second.map(m=>m.teamGoals-m.teamHtGoals)),conceded:avg(second.map(m=>m.opponentGoals-m.opponentHtGoals)),over15Pct:pct(second.filter(m=>(m.homeGoals-m.homeHtGoals)+(m.awayGoals-m.awayHtGoals)>1).length,second.length)},
    markets:{bttsPct:pct(full.filter(m=>m.homeGoals>0&&m.awayGoals>0).length,full.length),over15Pct:pct(full.filter(m=>m.homeGoals+m.awayGoals>1).length,full.length),over25Pct:pct(full.filter(m=>m.homeGoals+m.awayGoals>2).length,full.length)},
    averages:{corners:avg(corners),cards:avg(cards),shots:avg(shots),shotsOnTarget:avg(shotsOnTarget),fouls:avg(fouls)},
    coverage:{fullTime:full.length,halfTime:ht.length,secondHalf:second.length,corners:corners.length,cards:cards.length,shots:shots.length,shotsOnTarget:shotsOnTarget.length,fouls:fouls.length}
  };
}

function teamPerspective(teamId, matches) {
  const normalized = matches.map(m => {
    const isHome = String(m.homeTeamId) === String(teamId);
    const teamGoals = isHome ? m.homeGoals : m.awayGoals;
    const opponentGoals = isHome ? m.awayGoals : m.homeGoals;
    const teamHtGoals = isHome ? m.homeHtGoals : m.awayHtGoals;
    const opponentHtGoals = isHome ? m.awayHtGoals : m.homeHtGoals;
    const stats = (m.teamStats || {})[String(teamId)] || {};
    return {...m,isHome,teamGoals,opponentGoals,teamHtGoals,opponentHtGoals,
      corners:stats.corners,cards:stats.cards,shots:stats.shots,shotsOnTarget:stats.shotsOnTarget,fouls:stats.fouls};
  }).filter(m => finite(m.teamGoals) && finite(m.opponentGoals));
  const recent = normalized.slice(0,10);
  const last5 = recent.slice(0,5);
  return {
    sample:recent.length,
    last5:summarize(last5),
    last10:summarize(recent),
    home:summarize(recent.filter(m=>m.isHome)),
    away:summarize(recent.filter(m=>!m.isHome)),
    homeMatches:recent.filter(m=>m.isHome).length,
    awayMatches:recent.filter(m=>!m.isHome).length
  };
}

function confidence(sample, coverage) {
  if (sample >= 8 && coverage >= 8) return 'alta';
  if (sample >= 5 && coverage >= 5) return 'moderada';
  return 'baixa';
}

module.exports = { summarize, teamPerspective, confidence };
