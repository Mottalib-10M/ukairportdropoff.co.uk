/** Cases worked out by hand from the published charges (scripts/releves/*.json, read on 2026-12-06). */
import { describe, expect, it } from 'vitest';
import * as M from './tarifs';
const P = (id: string, j: number, h = 0, mi = 0) => M.coutParking(M.parking(id), M.minutesDe(j, h, mi));
describe('kerbside drop-off', () => {
  it('Luton: £9 up to 12 min, then £1 a minute up to 30', () => {
    expect(M.coutDepose('ltn', 12).prix).toBe(9);
    expect(M.coutDepose('ltn', 13).prix).toBe(10);
    expect(M.coutDepose('ltn', 30)).toEqual({ prix: 27, depasse: false });
    expect(M.coutDepose('ltn', 31).depasse).toBe(true);
  });
  it('Manchester: £5.50 for 5 min, £6.50 for 10, £25 up to 30', () => {
    expect(M.coutDepose('man', 5).prix).toBe(5.5);
    expect(M.coutDepose('man', 7).prix).toBe(6.5);
    expect(M.coutDepose('man', 30).prix).toBe(25);
  });
  it('Aberdeen: £7 for 15 min, £1 a minute to 30, £50 flat after', () => {
    expect(M.coutDepose('abz', 20).prix).toBe(12);
    expect(M.coutDepose('abz', 30).prix).toBe(22);
    expect(M.coutDepose('abz', 45).prix).toBe(50);
  });
  it('Cardiff: £4.50 per started 10 minutes', () => {
    expect(M.coutDepose('cwl', 10).prix).toBe(4.5);
    expect(M.coutDepose('cwl', 11).prix).toBe(9);
  });
  it('Stansted: £10 up to 15 min, £28 over', () => {
    expect(M.coutDepose('stn', 15).prix).toBe(10);
    expect(M.coutDepose('stn', 16).prix).toBe(28);
  });
  it('free, free first step, and not published', () => {
    expect(M.coutDepose('iom', 5).prix).toBe(0);
    expect(M.coutDepose('inv', 10).prix).toBe(0);
    expect(M.coutDepose('inv', 20).prix).toBe(3.9);
    expect(M.coutDepose('gci', 5).prix).toBeNull();
  });
  it('ranking puts free first and unpublished apart', () => {
    const r = M.rangDepose(10);
    expect(r.ok[0].c.prix).toBe(0);
    expect(r.autres.map((x) => x.a.id)).toContain('gci');
    for (let i = 1; i < r.ok.length; i++) expect(r.ok[i].c.prix!).toBeGreaterThanOrEqual(r.ok[i - 1].c.prix!);
  });
});
describe('turn-up car parks', () => {
  it('Stansted Mid Stay: free hour, £5 second hour, £48 a day', () => {
    expect(P('stn-mid', 0, 1)).toBe(0);
    expect(P('stn-mid', 0, 1, 30)).toBe(5);
    expect(P('stn-mid', 3)).toBe(144);
  });
  it('Luton Long Stay: £35 a day after the free 2 hours', () => {
    expect(P('ltn-long', 0, 2)).toBe(0);
    expect(P('ltn-long', 2)).toBe(70);
    expect(P('ltn-long', 2, 1)).toBe(105);
  });
  it('Prestwick Car Park One: table to 8 days, then £9 a day', () => {
    expect(P('pik-cp1', 8)).toBe(129);
    expect(P('pik-cp1', 9)).toBe(138);
  });
  it('Exeter P3: £130 for 5 days, then £30 a day', () => expect(P('ext-p3', 6)).toBe(160));
  it('Southampton short stay: no published price past 4 days', () => {
    expect(P('sou-short', 4)).toBe(225);
    expect(P('sou-short', 5)).toBeNull();
  });
  it('Jersey Long Stay: 45 min free, then £1 per started hour', () => {
    expect(P('jer-long', 0, 0, 45)).toBe(0);
    expect(P('jer-long', 0, 2)).toBe(2);
  });
});

describe('tour 1 des testeurs : palier suivant et option gratuite chiffrée', () => {
  it('Manchester 8 min : £25 à la 11e minute', () => expect(M.palierSuivant(M.aeroport('man').dropoff, 8)).toEqual({ a: 11, prix: 25 }));
  it('Stansted 18 min : limite à la 31e minute', () => expect(M.palierSuivant(M.aeroport('stn').dropoff, 18)).toEqual({ a: 31, prix: null }));
  it('Liverpool Drop Off 2, 40 min : £8', () => expect(M.coutGratuit('lpl', 40)).toBe(8));
  it('Liverpool Drop Off 2, 15 min : gratuit', () => expect(M.coutGratuit('lpl', 15)).toBe(0));
  it('Manchester : pas de parking lié', () => expect(M.coutGratuit('man', 90)).toBeNull());
});
