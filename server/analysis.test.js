'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {summarize,teamPerspective,confidence}=require('./analysis');
test('summarize calculates goal markets and leaves missing stats null',()=>{
 const rows=[
  {homeGoals:2,awayGoals:1,homeHtGoals:1,awayHtGoals:0,teamGoals:2,opponentGoals:1,teamHtGoals:1,opponentHtGoals:0,corners:10,cards:4},
  {homeGoals:0,awayGoals:0,homeHtGoals:0,awayHtGoals:0,teamGoals:0,opponentGoals:0,teamHtGoals:0,opponentHtGoals:0,corners:8,cards:2}
 ];
 const s=summarize(rows);
 assert.equal(s.markets.bttsPct,50);
 assert.equal(s.markets.over15Pct,50);
 assert.equal(s.firstHalf.over05Pct,50);
 assert.equal(s.averages.corners,9);
 assert.equal(s.averages.shots,null);
});
test('teamPerspective separates home and away and uses latest ten supplied rows',()=>{
 const rows=Array.from({length:12},(_,i)=>({homeTeamId:i%2?'2':'1',awayTeamId:i%2?'1':'2',homeGoals:1,awayGoals:0,homeHtGoals:0,awayHtGoals:0}));
 const s=teamPerspective('1',rows);
 assert.equal(s.sample,10);
 assert.equal(s.last5.matches,5);
 assert.equal(s.homeMatches+s.awayMatches,10);
});
test('confidence reflects both sample size and metric coverage',()=>{
 assert.equal(confidence(9,9),'alta');
 assert.equal(confidence(5,5),'moderada');
 assert.equal(confidence(10,2),'baixa');
});
