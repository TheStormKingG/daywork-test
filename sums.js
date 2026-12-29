// Pay sums. Whole Guyana dollars only. No screen code in here, so it can be tested alone.
(function (root) {
  const MIN_HOUR = 347; // G$ an hour, private sector minimum, in force since 1 July 2022
  const whole = (n) => Math.max(0, Math.round(Number(n) || 0));

  // q: { mode: 'day' | 'job', hours, days, rate, amount, hasMaterials, materials }
  function sums(q) {
    const hours = whole(q.hours) * whole(q.days);
    const labor = q.mode === 'job' ? whole(q.amount) : whole(q.rate) * whole(q.days);
    const materials = q.hasMaterials ? whole(q.materials) : 0;
    const least = MIN_HOUR * hours;
    return {
      hours, labor, materials, least,
      total: labor + materials,
      leastPerDay: MIN_HOUR * whole(q.hours),
      ok: hours > 0 && labor > 0 && labor >= least, // materials never count toward pay
    };
  }
  const money = (n) => 'G$' + String(whole(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const api = { sums, money, MIN_HOUR };
  if (typeof module !== 'undefined') module.exports = api;
  root.Sums = api;
})(globalThis);
