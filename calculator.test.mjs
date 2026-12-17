import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {calculate} from './site/calculator.mjs';

const account = '01626733164';
test('published examples and decimal formats', () => {
  for (const amount of ['155.41','0155,41']) assert.equal(calculate(account, amount).code, '465');
  assert.equal(calculate('94311200003', '347.39').code, '045');
  assert.deepEqual(calculate(account,'10'), calculate(account,'10.00'));
  assert.deepEqual(calculate(account,'10,5'), calculate(account,'10.50'));
  assert.equal(calculate(account,'0.01').extrapolated, true);
});

test('all municipal codes including legacy refunds', () => {
  const rows = readFileSync('lakatamia.csv','utf8').trim().split(/\r?\n/).slice(1);
  assert.ok(rows.length >= 70);
  for (const row of rows) {
    const [a,cents,expected] = row.split(',');
    const euros = (Number(cents)/100).toFixed(2);
    assert.equal(calculate(a, euros, cents < 0).code, expected, row);
  }
});

test('invalid inputs', () => {
  for (const a of ['','1626733164','016267331640','0162673316a']) assert.throws(() => calculate(a,'1'));
  for (const amount of ['','0','0.00','1.','1,000','1e3','1.2.3','-1','10000000'])
    assert.throws(() => calculate(account,amount));
  assert.throws(() => calculate(account,'-1000000',true));
});
