import { ApplianceRow, CalculationResult } from '../types';

export type CalculatorValues = Record<string, string>;

export interface CalculationOutcome {
  error?: string;
  result?: CalculationResult;
}

const CURRENCY_SYMBOLS: Record<string, string> = {
  INR: '₹',
  USD: '$',
  GBP: '£',
  CAD: 'CA$',
  AUD: 'A$',
  EUR: '€',
  AED: 'AED ',
  SGD: 'S$',
  JPY: '¥',
};

function getSymbol(currency?: string): string {
  return CURRENCY_SYMBOLS[currency || 'INR'] || '₹';
}

function fmtNum(val: number, decimals = 2): string {
  if (!Number.isFinite(val)) return '0';
  return val.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function fmtCurrency(val: number, currency = 'INR', decimals = 0): string {
  const sym = getSymbol(currency);
  const effectiveDecimals = currency === 'JPY' && decimals === 0 ? 0 : decimals;
  const abs = Math.abs(val);
  const formatted =
    currency === 'INR'
      ? abs.toLocaleString('en-IN', {
          minimumFractionDigits: effectiveDecimals,
          maximumFractionDigits: effectiveDecimals,
        })
      : abs.toLocaleString('en-US', {
          minimumFractionDigits: effectiveDecimals,
          maximumFractionDigits: effectiveDecimals,
        });
  return `${val < 0 ? '-' : ''}${sym}${formatted}`;
}

function parseNum(
  values: CalculatorValues,
  key: string,
  label: string,
  opts: { min?: number; max?: number; allowZero?: boolean } = {}
): { value: number; error?: string } {
  const raw = (values[key] ?? '').toString().trim();
  if (raw === '') {
    return { value: 0, error: `Please enter a value for ${label}.` };
  }
  const num = Number(raw);
  if (!Number.isFinite(num)) {
    return { value: 0, error: `${label} must be a valid number.` };
  }
  if (!opts.allowZero && num <= 0 && (opts.min === undefined || opts.min >= 0)) {
    return { value: 0, error: `${label} must be greater than zero.` };
  }
  if (opts.min !== undefined && num < opts.min) {
    return { value: 0, error: `${label} must be at least ${opts.min}.` };
  }
  if (opts.max !== undefined && num > opts.max) {
    return { value: 0, error: `${label} cannot exceed ${opts.max}.` };
  }
  return { value: num };
}

function formatYearsAndMonths(years: number): string {
  if (!Number.isFinite(years) || years <= 0) return 'Not recoverable';
  if (years > 50) return '50+ years';
  const wholeYears = Math.floor(years);
  const months = Math.round((years - wholeYears) * 12);
  if (months === 12) return `${wholeYears + 1} yrs 0 mos`;
  return `${wholeYears} yrs ${months} mos`;
}

export function runSolarCalculation(
  slug: string,
  values: CalculatorValues,
  appliances?: ApplianceRow[]
): CalculationOutcome {
  switch (slug) {
    case 'solar-panel-size-calculator': {
      const dailyKwh = parseNum(values, 'dailyKwh', 'Daily Electricity Consumption', { min: 0.1, max: 10000 });
      if (dailyKwh.error) return { error: dailyKwh.error };
      const sunHours = parseNum(values, 'peakSunHours', 'Peak Sun Hours', { min: 1, max: 12 });
      if (sunHours.error) return { error: sunHours.error };
      const efficiency = parseNum(values, 'efficiency', 'System Efficiency', { min: 40, max: 98 });
      if (efficiency.error) return { error: efficiency.error };
      const panelWatts = parseNum(values, 'panelWatts', 'Individual Panel Wattage', { min: 50, max: 1000 });
      if (panelWatts.error) return { error: panelWatts.error };

      const effRatio = efficiency.value / 100;
      const requiredKw = dailyKwh.value / (sunHours.value * effRatio);
      const requiredWatts = requiredKw * 1000;
      const panelCount = Math.ceil(requiredWatts / panelWatts.value);
      const actualArrayKw = (panelCount * panelWatts.value) / 1000;
      const roofSqFt = panelCount * 24;
      const roofSqM = roofSqFt * 0.092903;
      const estDailyOutput = actualArrayKw * sunHours.value * effRatio;

      return {
        result: {
          headlineLabel: 'Estimated Solar Panel Capacity Required',
          headlineValue: `${fmtNum(requiredKw, 2)} kW (${Math.round(requiredWatts).toLocaleString()} W)`,
          headlineSubtext: `Estimated ${panelCount} panels rated at ${panelWatts.value} W each (Installed array: ${fmtNum(actualArrayKw, 2)} kW)`,
          metrics: [
            { label: 'Estimated Panels Needed', value: `${panelCount} Panels`, sublabel: `at ${panelWatts.value} W/panel`, highlight: true },
            { label: 'Installed Array Size', value: `${fmtNum(actualArrayKw, 2)} kW`, sublabel: 'Rounded to whole panels' },
            { label: 'Est. Daily Output', value: `${fmtNum(estDailyOutput, 2)} kWh/day`, sublabel: `at ${sunHours.value} peak sun hrs` },
            { label: 'Est. Shade-Free Roof Area', value: `${Math.round(roofSqFt)} sq ft`, sublabel: `~${fmtNum(roofSqM, 1)} sq m` },
          ],
          breakdownTitle: 'Sizing Summary (Estimate)',
          breakdownRows: [
            { label: 'Target Daily Energy Need', value: `${fmtNum(dailyKwh.value, 2)} kWh/day` },
            { label: 'Peak Sun Hours Assumed', value: `${fmtNum(sunHours.value, 1)} hrs/day` },
            { label: 'Overall System Efficiency (PR)', value: `${fmtNum(efficiency.value, 0)}%`, note: 'Includes inverter, wiring, dust & heat losses', barPct: efficiency.value },
            { label: 'Exact DC Capacity Needed', value: `${fmtNum(requiredKw, 2)} kW` },
            { label: 'Practical Array with Whole Panels', value: `${panelCount} × ${panelWatts.value} W = ${fmtNum(actualArrayKw, 2)} kW` },
          ],
          assumptions: [
            `Uses a ${efficiency.value}% overall performance ratio (accounting for inverter conversion, cable losses, temperature derating, and light soiling).`,
            'Roof area estimate assumes ~24 sq ft (2.23 sq m) per modern high-wattage panel including maintenance spacing.',
            'Actual output varies seasonally based on local irradiance, shading, roof pitch, and panel orientation.',
          ],
        },
      };
    }

    case 'solar-system-size-calculator': {
      const consumption = parseNum(values, 'consumption', 'Electricity Consumption', { min: 1, max: 500000 });
      if (consumption.error) return { error: consumption.error };
      const sunHours = parseNum(values, 'peakSunHours', 'Peak Sun Hours', { min: 1, max: 12 });
      if (sunHours.error) return { error: sunHours.error };
      const losses = parseNum(values, 'losses', 'System Losses', { min: 5, max: 50 });
      if (losses.error) return { error: losses.error };
      const offset = parseNum(values, 'offset', 'Target Solar Offset', { min: 10, max: 120 });
      if (offset.error) return { error: offset.error };

      const period = values.period || 'monthly';
      const dailyKwh = period === 'monthly' ? consumption.value / 30 : consumption.value;
      const targetDailyKwh = dailyKwh * (offset.value / 100);
      const effFactor = 1 - losses.value / 100;
      const systemKw = targetDailyKwh / (sunHours.value * effFactor);
      const recommendedTier = Math.ceil(systemKw * 2) / 2;
      const estDailyGen = systemKw * sunHours.value * effFactor;
      const estMonthlyGen = estDailyGen * 30;
      const estYearlyGen = estDailyGen * 365;

      return {
        result: {
          headlineLabel: 'Estimated Solar System Capacity',
          headlineValue: `${fmtNum(systemKw, 2)} kW`,
          headlineSubtext: `Suggested practical system size: ~${fmtNum(recommendedTier, 1)} kW (targeting ${offset.value}% of your usage)`,
          metrics: [
            { label: 'Daily Energy Target', value: `${fmtNum(targetDailyKwh, 2)} kWh`, sublabel: `${offset.value}% of ${fmtNum(dailyKwh, 1)} kWh/day`, highlight: true },
            { label: 'Est. Monthly Generation', value: `${fmtNum(estMonthlyGen, 0)} kWh`, sublabel: '30-day average' },
            { label: 'Est. Annual Generation', value: `${fmtNum(estYearlyGen, 0)} kWh`, sublabel: '365-day estimate' },
            { label: 'Effective Yield Factor', value: `${fmtNum(sunHours.value * effFactor, 2)} kWh/kW/day`, sublabel: `After ${losses.value}% losses` },
          ],
          breakdownTitle: 'System Capacity Parameters (Estimate)',
          breakdownRows: [
            { label: 'Baseline Daily Consumption', value: `${fmtNum(dailyKwh, 2)} kWh/day` },
            { label: 'Target Solar Offset', value: `${offset.value}% (${fmtNum(targetDailyKwh, 2)} kWh/day)`, barPct: Math.min(100, offset.value) },
            { label: 'Derating / System Losses', value: `${losses.value}% (Performance Ratio ${(effFactor * 100).toFixed(0)}%)`, barPct: Math.round(effFactor * 100) },
            { label: 'Calculated DC System Capacity', value: `${fmtNum(systemKw, 2)} kW` },
            { label: 'Nearest 0.5 kW Standard Tier', value: `${fmtNum(recommendedTier, 1)} kW` },
          ],
          assumptions: [
            'Monthly input is converted to daily average using a 30-day billing cycle.',
            `System losses of ${losses.value}% represent typical inverter, thermal, mismatch, and cabling derating.`,
            'Check local utility net-metering capacity caps before finalizing system size.',
          ],
        },
      };
    }

    case 'solar-panel-wattage-calculator': {
      const mode = values.mode || 'vi';
      const panelCount = parseNum(values, 'panelCount', 'Number of Panels', { min: 1, max: 10000 });
      if (panelCount.error) return { error: panelCount.error };

      if (mode === 'vi') {
        const vmp = parseNum(values, 'vmp', 'Voltage at Max Power (Vmp)', { min: 1, max: 150 });
        if (vmp.error) return { error: vmp.error };
        const imp = parseNum(values, 'imp', 'Current at Max Power (Imp)', { min: 0.1, max: 50 });
        if (imp.error) return { error: imp.error };

        const singleWatts = vmp.value * imp.value;
        const totalWatts = singleWatts * panelCount.value;
        const realWorldWatts = singleWatts * 0.87;

        return {
          result: {
            headlineLabel: 'Estimated Rated Panel Wattage (STC)',
            headlineValue: `${fmtNum(singleWatts, 1)} W`,
            headlineSubtext: `Total for ${panelCount.value} panel(s): ${fmtNum(totalWatts, 0)} W (${fmtNum(totalWatts / 1000, 2)} kW)`,
            metrics: [
              { label: 'Total Array Wattage', value: `${fmtNum(totalWatts / 1000, 2)} kW`, sublabel: `${fmtNum(totalWatts, 0)} W DC`, highlight: true },
              { label: 'Est. Real-World (PTC)', value: `${fmtNum(realWorldWatts, 1)} W`, sublabel: '~87% of STC rating' },
              { label: 'Operating Voltage (Vmp)', value: `${fmtNum(vmp.value, 1)} V`, sublabel: 'Per panel' },
              { label: 'Operating Current (Imp)', value: `${fmtNum(imp.value, 2)} A`, sublabel: 'Per panel' },
            ],
            breakdownTitle: 'Electrical Power Calculation',
            breakdownRows: [
              { label: 'Formula Applied', value: 'P = Vmp × Imp' },
              { label: 'Single Panel Power (STC)', value: `${fmtNum(vmp.value, 2)} V × ${fmtNum(imp.value, 2)} A = ${fmtNum(singleWatts, 1)} W` },
              { label: 'Array Quantity', value: `${panelCount.value} panels` },
              { label: 'Total DC Rated Power', value: `${fmtNum(totalWatts, 1)} W (${fmtNum(totalWatts / 1000, 3)} kW)` },
            ],
            assumptions: [
              'Standard Test Conditions (STC) assume 1,000 W/m² irradiance and 25°C cell temperature.',
              'Real-world field output (PTC) is typically 10%–15% lower due to higher rooftop cell temperatures.',
            ],
          },
        };
      } else {
        const length = parseNum(values, 'length', 'Panel Length', { min: 0.2, max: 5 });
        if (length.error) return { error: length.error };
        const width = parseNum(values, 'width', 'Panel Width', { min: 0.2, max: 5 });
        if (width.error) return { error: width.error };
        const panelEff = parseNum(values, 'panelEfficiency', 'Panel Efficiency', { min: 5, max: 35 });
        if (panelEff.error) return { error: panelEff.error };

        const area = length.value * width.value;
        const singleWatts = area * 1000 * (panelEff.value / 100);
        const totalWatts = singleWatts * panelCount.value;
        const powerDensity = singleWatts / area;

        return {
          result: {
            headlineLabel: 'Estimated Panel Wattage from Dimensions',
            headlineValue: `${fmtNum(singleWatts, 1)} W`,
            headlineSubtext: `Total for ${panelCount.value} panel(s): ${fmtNum(totalWatts / 1000, 2)} kW (Area: ${fmtNum(area, 2)} m²/panel)`,
            metrics: [
              { label: 'Total Array Power', value: `${fmtNum(totalWatts / 1000, 2)} kW`, sublabel: `${fmtNum(totalWatts, 0)} W DC`, highlight: true },
              { label: 'Single Panel Area', value: `${fmtNum(area, 2)} m²`, sublabel: `${fmtNum(area * 10.7639, 1)} sq ft` },
              { label: 'Power Density', value: `${fmtNum(powerDensity, 0)} W/m²`, sublabel: `at ${panelEff.value}% efficiency` },
              { label: 'Est. Real-World Output', value: `${fmtNum(singleWatts * 0.87, 1)} W`, sublabel: '~87% of STC' },
            ],
            breakdownTitle: 'Area & Efficiency Calculation',
            breakdownRows: [
              { label: 'Panel Surface Area', value: `${fmtNum(length.value, 2)} m × ${fmtNum(width.value, 2)} m = ${fmtNum(area, 2)} m²` },
              { label: 'Standard Solar Irradiance', value: '1,000 W/m² (STC)' },
              { label: 'Single Panel Rated Output', value: `${fmtNum(singleWatts, 1)} W` },
              { label: 'Total Array Capacity', value: `${fmtNum(totalWatts, 0)} W (${fmtNum(totalWatts / 1000, 2)} kW)` },
            ],
            assumptions: [
              'Calculated at Standard Test Conditions (1,000 W/m² peak irradiance, AM 1.5 spectrum, 25°C cell temp).',
              'Use panel datasheet Vmp and Imp values for exact electrical string design.',
            ],
          },
        };
      }
    }

    case 'solar-electricity-generation-calculator': {
      const capacityKw = parseNum(values, 'capacityKw', 'Solar System Capacity', { min: 0.1, max: 10000 });
      if (capacityKw.error) return { error: capacityKw.error };
      const sunHours = parseNum(values, 'peakSunHours', 'Peak Sun Hours', { min: 1, max: 12 });
      if (sunHours.error) return { error: sunHours.error };
      const losses = parseNum(values, 'losses', 'System Losses', { min: 5, max: 50 });
      if (losses.error) return { error: losses.error };
      const orientation = parseNum(values, 'orientationFactor', 'Tilt & Orientation Factor', { min: 50, max: 105 });
      if (orientation.error) return { error: orientation.error };

      const performanceRatio = (1 - losses.value / 100) * (orientation.value / 100);
      const dailyKwh = capacityKw.value * sunHours.value * performanceRatio;
      const monthlyKwh = dailyKwh * 30;
      const yearlyKwh = dailyKwh * 365;
      let lifetime25Kwh = 0;
      for (let y = 0; y < 25; y++) {
        lifetime25Kwh += yearlyKwh * Math.pow(0.995, y);
      }

      return {
        result: {
          headlineLabel: 'Estimated Yearly Electricity Generation',
          headlineValue: `${fmtNum(yearlyKwh, 0)} kWh / year`,
          headlineSubtext: `Estimated ${fmtNum(dailyKwh, 2)} kWh/day • ${fmtNum(monthlyKwh, 0)} kWh/month`,
          metrics: [
            { label: 'Est. Daily Output', value: `${fmtNum(dailyKwh, 2)} kWh`, sublabel: 'Average per day', highlight: true },
            { label: 'Est. Monthly Output', value: `${fmtNum(monthlyKwh, 0)} kWh`, sublabel: '30-day estimate' },
            { label: 'Est. Annual Output', value: `${fmtNum(yearlyKwh, 0)} kWh`, sublabel: 'Year 1 estimate' },
            { label: 'Est. 25-Year Output', value: `${fmtNum(lifetime25Kwh, 0)} kWh`, sublabel: 'With 0.5%/yr degradation' },
          ],
          breakdownTitle: 'Generation Model Details (Estimate)',
          breakdownRows: [
            { label: 'Installed DC Capacity', value: `${fmtNum(capacityKw.value, 2)} kW` },
            { label: 'Effective Performance Factor', value: `${fmtNum(performanceRatio * 100, 1)}%`, barPct: Math.min(100, Math.round(performanceRatio * 100)) },
            { label: 'Specific Yield', value: `${fmtNum(yearlyKwh / capacityKw.value, 0)} kWh / kW / year` },
            { label: 'Summer Peak Estimate (+15%)', value: `${fmtNum(dailyKwh * 1.15, 1)} kWh/day`, barPct: 100 },
            { label: 'Overcast / Winter Dip (-20%)', value: `${fmtNum(dailyKwh * 0.8, 1)} kWh/day`, barPct: 70 },
          ],
          assumptions: [
            `Net efficiency combines ${losses.value}% system losses and ${orientation.value}% tilt/azimuth alignment.`,
            '25-year cumulative estimate applies a conservative 0.5% annual module power degradation rate.',
            'Real daily output fluctuates with cloud cover, seasonal sun angles, ambient temperature, and panel cleanliness.',
          ],
        },
      };
    }

    case 'solar-panel-cost-calculator': {
      const currency = values.currency || 'INR';
      const qty = parseNum(values, 'panelQuantity', 'Number of Solar Panels', { min: 1, max: 10000 });
      if (qty.error) return { error: qty.error };
      const watts = parseNum(values, 'panelWattage', 'Wattage per Panel', { min: 50, max: 1000 });
      if (watts.error) return { error: watts.error };
      const pricingMode = values.pricingMode || 'perWatt';
      const unitPrice = parseNum(values, 'unitPrice', pricingMode === 'perWatt' ? 'Price per Watt' : 'Price per Panel', { min: 0.01, max: 10000000 });
      if (unitPrice.error) return { error: unitPrice.error };
      const taxRate = parseNum(values, 'taxRate', 'Tax / GST / VAT Rate', { min: 0, max: 40, allowZero: true });
      if (taxRate.error) return { error: taxRate.error };

      const totalWatts = qty.value * watts.value;
      const totalKw = totalWatts / 1000;
      const subtotal = pricingMode === 'perWatt' ? totalWatts * unitPrice.value : qty.value * unitPrice.value;
      const taxAmount = subtotal * (taxRate.value / 100);
      const totalCost = subtotal + taxAmount;
      const effectivePerWatt = totalCost / totalWatts;
      const effectivePerPanel = totalCost / qty.value;

      return {
        result: {
          headlineLabel: 'Estimated Total Solar Panel Cost',
          headlineValue: fmtCurrency(totalCost, currency, 0),
          headlineSubtext: `For ${qty.value} panels × ${watts.value} W (${fmtNum(totalKw, 2)} kW total DC capacity)`,
          metrics: [
            { label: 'Total Array Capacity', value: `${fmtNum(totalKw, 2)} kW`, sublabel: `${totalWatts.toLocaleString()} W`, highlight: true },
            { label: 'Equipment Subtotal', value: fmtCurrency(subtotal, currency, 0), sublabel: 'Before taxes' },
            { label: `Tax / VAT (${taxRate.value}%)`, value: fmtCurrency(taxAmount, currency, 0), sublabel: 'User-entered rate' },
            { label: 'Effective Cost / Watt', value: `${fmtCurrency(effectivePerWatt, currency, 2)}/W`, sublabel: `${fmtCurrency(effectivePerPanel, currency, 0)}/panel` },
          ],
          breakdownTitle: 'Panel Equipment Cost Breakdown (Estimate)',
          breakdownRows: [
            { label: 'Panel Quantity & Rating', value: `${qty.value} × ${watts.value} W` },
            { label: 'Pricing Basis Entered', value: pricingMode === 'perWatt' ? `${fmtCurrency(unitPrice.value, currency, 2)} per Watt` : `${fmtCurrency(unitPrice.value, currency, 0)} per Panel` },
            { label: 'Pre-Tax Panel Cost', value: fmtCurrency(subtotal, currency, 0), barPct: Math.round((subtotal / totalCost) * 100) },
            { label: 'Estimated Taxes', value: fmtCurrency(taxAmount, currency, 0), barPct: Math.round((taxAmount / totalCost) * 100) },
            { label: 'Estimated Total Panel Cost', value: fmtCurrency(totalCost, currency, 0), barPct: 100 },
          ],
          assumptions: [
            'Covers photovoltaic modules only; does not include inverter, mounting structure, wiring, or installation labour.',
            'Prices vary significantly by module technology (Mono PERC, TOPCon, Bifacial), brand warranty, and local supplier quotes.',
          ],
        },
      };
    }

    case 'solar-installation-cost-calculator': {
      const currency = values.currency || 'INR';
      const systemKw = parseNum(values, 'systemKw', 'System Capacity (kW)', { min: 0.2, max: 5000 });
      if (systemKw.error) return { error: systemKw.error };
      const panelsCost = parseNum(values, 'panelsCost', 'Solar Panels Cost', { min: 0, allowZero: true });
      if (panelsCost.error) return { error: panelsCost.error };
      const inverterCost = parseNum(values, 'inverterCost', 'Inverter Cost', { min: 0, allowZero: true });
      if (inverterCost.error) return { error: inverterCost.error };
      const mountingCost = parseNum(values, 'mountingCost', 'Mounting Structure Cost', { min: 0, allowZero: true });
      if (mountingCost.error) return { error: mountingCost.error };
      const wiringCost = parseNum(values, 'wiringCost', 'Wiring & Safety Gear Cost', { min: 0, allowZero: true });
      if (wiringCost.error) return { error: wiringCost.error };
      const labourCost = parseNum(values, 'labourCost', 'Installation Labour Cost', { min: 0, allowZero: true });
      if (labourCost.error) return { error: labourCost.error };
      const otherCost = parseNum(values, 'otherCost', 'Permits, Net Metering & Other Costs', { min: 0, allowZero: true });
      if (otherCost.error) return { error: otherCost.error };

      const total =
        panelsCost.value +
        inverterCost.value +
        mountingCost.value +
        wiringCost.value +
        labourCost.value +
        otherCost.value;

      if (total <= 0) {
        return { error: 'Please enter at least one component cost greater than zero.' };
      }

      const costPerKw = total / systemKw.value;
      const costPerWatt = costPerKw / 1000;
      const pct = (v: number) => Math.round((v / total) * 100);
      const share = (v: number) => `${((v / total) * 100).toFixed(1)}% of total`;

      return {
        result: {
          headlineLabel: 'Estimated Total Solar Installation Cost',
          headlineValue: fmtCurrency(total, currency, 0),
          headlineSubtext: `Average ${fmtCurrency(costPerKw, currency, 0)} per kW (${fmtCurrency(costPerWatt, currency, 2)}/W) for a ${fmtNum(systemKw.value, 2)} kW system`,
          metrics: [
            { label: 'Cost per kW', value: fmtCurrency(costPerKw, currency, 0), sublabel: 'Turnkey estimate', highlight: true },
            { label: 'Cost per Watt', value: `${fmtCurrency(costPerWatt, currency, 2)}/W`, sublabel: 'All-inclusive DC' },
            { label: 'Hardware Share', value: share(panelsCost.value + inverterCost.value + mountingCost.value + wiringCost.value), sublabel: 'Equipment & BOS' },
            { label: 'Labour & Soft Costs', value: share(labourCost.value + otherCost.value), sublabel: 'Installation & permits' },
          ],
          breakdownTitle: 'Itemized Installation Cost Breakdown (Estimate)',
          breakdownRows: [
            { label: 'Solar Panels', value: fmtCurrency(panelsCost.value, currency, 0), note: share(panelsCost.value), barPct: pct(panelsCost.value) },
            { label: 'Solar Inverter', value: fmtCurrency(inverterCost.value, currency, 0), note: share(inverterCost.value), barPct: pct(inverterCost.value) },
            { label: 'Mounting Structure', value: fmtCurrency(mountingCost.value, currency, 0), note: share(mountingCost.value), barPct: pct(mountingCost.value) },
            { label: 'Wiring, ACDB/DCDB & Earthing', value: fmtCurrency(wiringCost.value, currency, 0), note: share(wiringCost.value), barPct: pct(wiringCost.value) },
            { label: 'Installation Labour', value: fmtCurrency(labourCost.value, currency, 0), note: share(labourCost.value), barPct: pct(labourCost.value) },
            { label: 'Permits, Metering & Misc', value: fmtCurrency(otherCost.value, currency, 0), note: share(otherCost.value), barPct: pct(otherCost.value) },
          ],
          assumptions: [
            'All line items reflect your locally entered supplier/installer quotes.',
            'Does not assume any government subsidy or tax credit; verify current official scheme terms in your region before deducting incentives.',
          ],
        },
      };
    }

    case 'solar-savings-calculator': {
      const currency = values.currency || 'INR';
      const monthlyUsage = parseNum(values, 'monthlyUsage', 'Monthly Electricity Usage', { min: 10, max: 500000 });
      if (monthlyUsage.error) return { error: monthlyUsage.error };
      const tariff = parseNum(values, 'tariff', 'Local Electricity Tariff', { min: 0.01, max: 1000 });
      if (tariff.error) return { error: tariff.error };
      const monthlySolarGen = parseNum(values, 'monthlySolarGen', 'Estimated Monthly Solar Generation', { min: 1, max: 500000 });
      if (monthlySolarGen.error) return { error: monthlySolarGen.error };
      const selfConsumption = parseNum(values, 'selfConsumption', 'Self-Consumption Ratio', { min: 0, max: 100, allowZero: true });
      if (selfConsumption.error) return { error: selfConsumption.error };
      const exportRate = parseNum(values, 'exportRate', 'Grid Export / Net-Metering Rate', { min: 0, max: 1000, allowZero: true });
      if (exportRate.error) return { error: exportRate.error };
      const escalation = parseNum(values, 'escalation', 'Annual Tariff Increase', { min: 0, max: 20, allowZero: true });
      if (escalation.error) return { error: escalation.error };

      const currentMonthlyBill = monthlyUsage.value * tariff.value;
      const directUsedKwh = Math.min(monthlyUsage.value, monthlySolarGen.value * (selfConsumption.value / 100));
      const exportedKwh = Math.max(0, monthlySolarGen.value - directUsedKwh);
      const monthlyDirectSavings = directUsedKwh * tariff.value;
      const monthlyExportCredit = exportedKwh * exportRate.value;
      const monthlySavings = Math.min(currentMonthlyBill, monthlyDirectSavings + monthlyExportCredit);
      const remainingMonthlyBill = Math.max(0, currentMonthlyBill - monthlySavings);
      const annualSavingsY1 = monthlySavings * 12;

      let savings10Yr = 0;
      let savings25Yr = 0;
      for (let y = 0; y < 25; y++) {
        const yrFactor = Math.pow(1 + escalation.value / 100, y) * Math.pow(0.995, y);
        const yrSave = annualSavingsY1 * yrFactor;
        if (y < 10) savings10Yr += yrSave;
        savings25Yr += yrSave;
      }

      const billReductionPct = Math.min(100, Math.round((monthlySavings / currentMonthlyBill) * 100));

      return {
        result: {
          headlineLabel: 'Estimated Monthly Electricity Savings',
          headlineValue: fmtCurrency(monthlySavings, currency, 0),
          headlineSubtext: `Estimated ${fmtCurrency(annualSavingsY1, currency, 0)}/year • Bill drops from ${fmtCurrency(currentMonthlyBill, currency, 0)} to ~${fmtCurrency(remainingMonthlyBill, currency, 0)}/mo`,
          metrics: [
            { label: 'Est. Annual Savings (Yr 1)', value: fmtCurrency(annualSavingsY1, currency, 0), sublabel: 'Before fixed grid fees', highlight: true },
            { label: 'Est. Remaining Monthly Bill', value: fmtCurrency(remainingMonthlyBill, currency, 0), sublabel: 'Variable energy portion' },
            { label: 'Est. 10-Year Savings', value: fmtCurrency(savings10Yr, currency, 0), sublabel: `At ${escalation.value}%/yr tariff growth` },
            { label: 'Est. 25-Year Savings', value: fmtCurrency(savings25Yr, currency, 0), sublabel: 'With 0.5%/yr panel aging' },
          ],
          breakdownTitle: 'Monthly Energy & Savings Breakdown (Estimate)',
          breakdownRows: [
            { label: 'Current Estimated Monthly Bill', value: fmtCurrency(currentMonthlyBill, currency, 0), barPct: 100 },
            {
              label: 'Solar Self-Consumed Energy',
              value: `${fmtNum(directUsedKwh, 0)} kWh (${fmtCurrency(monthlyDirectSavings, currency, 0)})`,
              barPct: Math.min(100, Math.round((monthlyDirectSavings / currentMonthlyBill) * 100)),
            },
            {
              label: 'Solar Exported to Grid',
              value: `${fmtNum(exportedKwh, 0)} kWh (${fmtCurrency(monthlyExportCredit, currency, 0)})`,
              barPct: Math.min(100, Math.round((monthlyExportCredit / currentMonthlyBill) * 100)),
            },
            {
              label: 'Estimated Monthly Bill Reduction',
              value: `${((monthlySavings / currentMonthlyBill) * 100).toFixed(1)}%`,
              barPct: billReductionPct,
            },
          ],
          assumptions: [
            'Fixed monthly utility connection/meter charges are not deducted and usually still apply even with solar.',
            'Multi-year projections include 0.5%/year panel degradation and your entered electricity tariff escalation rate.',
            'Savings are estimates only and are not guaranteed; actual utility billing depends on your local net-metering policy.',
          ],
        },
      };
    }

    case 'solar-roi-calculator': {
      const currency = values.currency || 'INR';
      const initialCost = parseNum(values, 'initialCost', 'Initial Solar Investment', { min: 100 });
      if (initialCost.error) return { error: initialCost.error };
      const annualSavings = parseNum(values, 'annualSavings', 'Estimated Annual Savings', { min: 1 });
      if (annualSavings.error) return { error: annualSavings.error };
      const annualMaint = parseNum(values, 'annualMaint', 'Annual Maintenance Cost', { min: 0, allowZero: true });
      if (annualMaint.error) return { error: annualMaint.error };
      const years = parseNum(values, 'years', 'Analysis Period (Years)', { min: 1, max: 35 });
      if (years.error) return { error: years.error };
      const inflation = parseNum(values, 'inflation', 'Annual Tariff Escalation', { min: 0, max: 20, allowZero: true });
      if (inflation.error) return { error: inflation.error };

      let totalSavings = 0;
      let totalMaint = 0;
      for (let y = 0; y < years.value; y++) {
        totalSavings += annualSavings.value * Math.pow(1 + inflation.value / 100, y) * Math.pow(0.995, y);
        totalMaint += annualMaint.value * Math.pow(1.03, y);
      }
      const netProfit = totalSavings - totalMaint - initialCost.value;
      const totalRoiPct = (netProfit / initialCost.value) * 100;
      const annualizedRoi = totalRoiPct / years.value;

      return {
        result: {
          headlineLabel: `Estimated ${years.value}-Year Solar ROI`,
          headlineValue: `${fmtNum(totalRoiPct, 1)}%`,
          headlineSubtext: `Estimated net lifetime gain: ${fmtCurrency(netProfit, currency, 0)} (Avg. ${fmtNum(annualizedRoi, 1)}% simple return/year)`,
          metrics: [
            { label: 'Est. Net Profit', value: fmtCurrency(netProfit, currency, 0), sublabel: `Over ${years.value} years`, highlight: true },
            { label: 'Avg. Annual Simple ROI', value: `${fmtNum(annualizedRoi, 1)}% / yr`, sublabel: 'Net gain ÷ years' },
            { label: 'Est. Cumulative Savings', value: fmtCurrency(totalSavings, currency, 0), sublabel: 'Gross electricity offset' },
            { label: 'Est. Lifetime Maintenance', value: fmtCurrency(totalMaint, currency, 0), sublabel: 'With 3%/yr cost inflation' },
          ],
          breakdownTitle: 'Investment Return Summary (Estimate)',
          breakdownRows: [
            { label: 'Initial Net Capital Outlay', value: fmtCurrency(initialCost.value, currency, 0), barPct: Math.min(100, Math.round((initialCost.value / totalSavings) * 100)) },
            { label: 'Year 1 Net Cash Benefit', value: fmtCurrency(annualSavings.value - annualMaint.value, currency, 0) },
            { label: `Projected Gross Savings (${years.value} yrs)`, value: fmtCurrency(totalSavings, currency, 0), barPct: 100 },
            { label: `Projected Maintenance (${years.value} yrs)`, value: fmtCurrency(totalMaint, currency, 0), barPct: Math.min(100, Math.round((totalMaint / totalSavings) * 100)) },
            { label: 'Projected Net Financial Gain', value: fmtCurrency(netProfit, currency, 0), barPct: Math.max(0, Math.min(100, Math.round((netProfit / totalSavings) * 100))) },
          ],
          assumptions: [
            'Applies 0.5%/year panel degradation, user-entered electricity rate escalation, and 3%/year maintenance inflation.',
            'Does not account for financing interest if purchased via loan; add loan interest to Initial Investment to model financed ROI.',
            'Financial returns are illustrative estimates only and not guaranteed investment advice.',
          ],
        },
      };
    }

    case 'solar-payback-period-calculator': {
      const currency = values.currency || 'INR';
      const netCost = parseNum(values, 'netCost', 'Total Net Solar Investment', { min: 100 });
      if (netCost.error) return { error: netCost.error };
      const annualSavings = parseNum(values, 'annualSavings', 'Annual Electricity Savings', { min: 1 });
      if (annualSavings.error) return { error: annualSavings.error };
      const annualMaint = parseNum(values, 'annualMaint', 'Annual Maintenance Cost', { min: 0, allowZero: true });
      if (annualMaint.error) return { error: annualMaint.error };
      const tariffGrowth = parseNum(values, 'tariffGrowth', 'Expected Annual Tariff Increase', { min: 0, max: 20, allowZero: true });
      if (tariffGrowth.error) return { error: tariffGrowth.error };

      const year1Net = annualSavings.value - annualMaint.value;
      if (year1Net <= 0) {
        return { error: 'Annual electricity savings must be higher than annual maintenance cost to recover the investment.' };
      }

      const simplePayback = netCost.value / year1Net;

      let cumulative = 0;
      let adjustedPayback = 0;
      let recovered = false;
      for (let y = 1; y <= 40; y++) {
        const yrSavings = annualSavings.value * Math.pow(1 + tariffGrowth.value / 100, y - 1) * Math.pow(0.995, y - 1);
        const yrMaint = annualMaint.value * Math.pow(1.03, y - 1);
        const netCf = Math.max(0, yrSavings - yrMaint);
        if (cumulative + netCf >= netCost.value) {
          const remaining = netCost.value - cumulative;
          adjustedPayback = y - 1 + (netCf > 0 ? remaining / netCf : 0);
          recovered = true;
          break;
        }
        cumulative += netCf;
      }

      const profitableYears = recovered ? Math.max(0, 25 - adjustedPayback) : 0;

      return {
        result: {
          headlineLabel: 'Estimated Solar Payback Period',
          headlineValue: recovered ? formatYearsAndMonths(adjustedPayback) : '40+ years',
          headlineSubtext: `Simple payback (flat tariffs): ${formatYearsAndMonths(simplePayback)} • Year 1 net cash flow: ${fmtCurrency(year1Net, currency, 0)}/yr`,
          metrics: [
            { label: 'Adjusted Payback', value: recovered ? `${fmtNum(adjustedPayback, 1)} Years` : '40+ Years', sublabel: `At ${tariffGrowth.value}% tariff growth`, highlight: true },
            { label: 'Simple Payback', value: `${fmtNum(simplePayback, 1)} Years`, sublabel: 'Flat electricity rates' },
            { label: 'Year 1 Net Benefit', value: fmtCurrency(year1Net, currency, 0), sublabel: 'Savings minus maintenance' },
            { label: 'Est. Post-Payback Years', value: `${fmtNum(profitableYears, 1)} Years`, sublabel: 'Out of 25-year panel life' },
          ],
          breakdownTitle: 'Payback Analysis Details (Estimate)',
          breakdownRows: [
            { label: 'Total Net System Cost', value: fmtCurrency(netCost.value, currency, 0) },
            { label: 'Year 1 Gross Solar Savings', value: fmtCurrency(annualSavings.value, currency, 0) },
            { label: 'Year 1 Maintenance Expense', value: fmtCurrency(annualMaint.value, currency, 0) },
            { label: 'Year 1 Net Cash Recovery', value: fmtCurrency(year1Net, currency, 0), barPct: Math.min(100, Math.round((year1Net / netCost.value) * 100)) },
            { label: 'Escalation-Adjusted Break-Even', value: recovered ? formatYearsAndMonths(adjustedPayback) : 'Beyond 40 years' },
          ],
          assumptions: [
            'Escalation-adjusted payback includes 0.5%/year panel degradation and 3%/year maintenance inflation.',
            'Unexpected major repairs (such as out-of-warranty inverter replacement around year 10–12) can extend payback slightly.',
          ],
        },
      };
    }

    case 'solar-battery-backup-calculator': {
      const loadWatts = parseNum(values, 'loadWatts', 'Connected Appliance Load', { min: 10, max: 500000 });
      if (loadWatts.error) return { error: loadWatts.error };
      const backupHours = parseNum(values, 'backupHours', 'Backup Duration', { min: 0.5, max: 168 });
      if (backupHours.error) return { error: backupHours.error };
      const invEff = parseNum(values, 'inverterEfficiency', 'Inverter & Wiring Efficiency', { min: 60, max: 98 });
      if (invEff.error) return { error: invEff.error };
      const voltage = parseNum(values, 'batteryVoltage', 'Battery System Voltage', { min: 12, max: 96 });
      if (voltage.error) return { error: voltage.error };
      const dod = parseNum(values, 'dod', 'Usable Depth of Discharge (DoD)', { min: 30, max: 95 });
      if (dod.error) return { error: dod.error };

      const netWh = loadWatts.value * backupHours.value;
      const grossWh = netWh / ((invEff.value / 100) * (dod.value / 100));
      const grossKwh = grossWh / 1000;
      const requiredAh = grossWh / voltage.value;
      const batteries150Ah = Math.ceil(requiredAh / 150);

      return {
        result: {
          headlineLabel: 'Estimated Battery Backup Storage Needed',
          headlineValue: `${fmtNum(grossKwh, 2)} kWh (${Math.ceil(requiredAh).toLocaleString()} Ah at ${voltage.value}V)`,
          headlineSubtext: `To power ${loadWatts.value} W for ${backupHours.value} hours (Net AC energy needed: ${fmtNum(netWh / 1000, 2)} kWh)`,
          metrics: [
            { label: 'Gross Battery Energy', value: `${fmtNum(grossKwh, 2)} kWh`, sublabel: `${Math.round(grossWh).toLocaleString()} Wh nominal`, highlight: true },
            { label: 'Required Bank Capacity', value: `${Math.ceil(requiredAh)} Ah`, sublabel: `at ${voltage.value}V DC` },
            { label: 'Net AC Load Energy', value: `${fmtNum(netWh / 1000, 2)} kWh`, sublabel: `${Math.round(netWh).toLocaleString()} Wh delivered` },
            { label: 'Example 150Ah Units', value: `${batteries150Ah} × 150Ah`, sublabel: `at ${voltage.value}V equivalent` },
          ],
          breakdownTitle: 'Backup Storage Sizing (Estimate)',
          breakdownRows: [
            { label: 'Connected Load × Hours', value: `${loadWatts.value} W × ${backupHours.value} h = ${fmtNum(netWh, 0)} Wh`, barPct: Math.round((netWh / grossWh) * 100) },
            { label: 'Inverter Efficiency Adjustment', value: `${invEff.value}% (${fmtNum(netWh / (invEff.value / 100), 0)} Wh DC draw)`, barPct: invEff.value },
            { label: 'Depth of Discharge Limit', value: `${dod.value}% usable capacity`, barPct: dod.value },
            { label: 'Total Nominal Storage Needed', value: `${fmtNum(grossKwh, 2)} kWh (${fmtNum(requiredAh, 1)} Ah @ ${voltage.value}V)`, barPct: 100 },
          ],
          assumptions: [
            'Typical usable Depth of Discharge is 50% for Lead-Acid/Tubular batteries and 80%–90% for LiFePO4 lithium batteries.',
            'High discharge rates (Peukert effect in lead-acid) and cold temperatures can further reduce effective runtime.',
          ],
        },
      };
    }

    case 'solar-battery-capacity-calculator': {
      const dailyLoadKwh = parseNum(values, 'dailyLoadKwh', 'Daily Backup Load', { min: 0.1, max: 1000 });
      if (dailyLoadKwh.error) return { error: dailyLoadKwh.error };
      const autonomyDays = parseNum(values, 'autonomyDays', 'Days of Autonomy', { min: 0.5, max: 14 });
      if (autonomyDays.error) return { error: autonomyDays.error };
      const voltage = parseNum(values, 'batteryVoltage', 'Battery Voltage', { min: 12, max: 96 });
      if (voltage.error) return { error: voltage.error };
      const dod = parseNum(values, 'dod', 'Depth of Discharge (DoD)', { min: 30, max: 95 });
      if (dod.error) return { error: dod.error };
      const efficiency = parseNum(values, 'efficiency', 'System Efficiency', { min: 65, max: 98 });
      if (efficiency.error) return { error: efficiency.error };
      const unitAh = parseNum(values, 'unitBatteryAh', 'Single Battery Unit Rating (Ah)', { min: 20, max: 1000 });
      if (unitAh.error) return { error: unitAh.error };

      const usableWh = dailyLoadKwh.value * 1000 * autonomyDays.value;
      const requiredWh = usableWh / ((dod.value / 100) * (efficiency.value / 100));
      const requiredKwh = requiredWh / 1000;
      const requiredAh = requiredWh / voltage.value;
      const stringsInParallel = Math.ceil(requiredAh / unitAh.value);
      const seriesPer12V = Math.max(1, Math.round(voltage.value / 12));
      const total12VUnits = stringsInParallel * seriesPer12V;

      return {
        result: {
          headlineLabel: 'Estimated Required Battery Capacity',
          headlineValue: `${fmtNum(requiredKwh, 2)} kWh (${Math.ceil(requiredAh).toLocaleString()} Ah)`,
          headlineSubtext: `${Math.round(requiredWh).toLocaleString()} Wh nominal at ${voltage.value}V for ${autonomyDays.value} day(s) of autonomy`,
          metrics: [
            { label: 'Nominal Energy (Wh)', value: `${Math.round(requiredWh).toLocaleString()} Wh`, sublabel: `${fmtNum(requiredKwh, 2)} kWh total`, highlight: true },
            { label: 'Capacity in Amp-Hours', value: `${Math.ceil(requiredAh)} Ah`, sublabel: `at ${voltage.value}V bank` },
            { label: 'Usable AC Energy', value: `${fmtNum(usableWh / 1000, 2)} kWh`, sublabel: `${autonomyDays.value} day(s) backup` },
            { label: `12V ${unitAh.value}Ah Units`, value: `${total12VUnits} Batteries`, sublabel: `${seriesPer12V}S × ${stringsInParallel}P layout` },
          ],
          breakdownTitle: 'Battery Bank Engineering Breakdown (Estimate)',
          breakdownRows: [
            { label: 'Total Usable Backup Target', value: `${fmtNum(usableWh / 1000, 2)} kWh`, barPct: Math.round((usableWh / requiredWh) * 100) },
            { label: 'Depth of Discharge (DoD)', value: `${dod.value}%`, barPct: dod.value },
            { label: 'Inverter & Cabling Efficiency', value: `${efficiency.value}%`, barPct: efficiency.value },
            { label: 'Required Nominal Capacity', value: `${fmtNum(requiredKwh, 2)} kWh (${Math.round(requiredWh).toLocaleString()} Wh)`, barPct: 100 },
            { label: 'Required Bank Ah Rating', value: `${fmtNum(requiredAh, 1)} Ah at ${voltage.value}V` },
          ],
          assumptions: [
            'Series-parallel battery count assumes standard 12V battery modules wired to match your chosen bank voltage.',
            'Consult battery manufacturer datasheets for maximum charge/discharge C-rate limits.',
          ],
        },
      };
    }

    case 'solar-inverter-size-calculator': {
      const runningLoad = parseNum(values, 'runningLoad', 'Total Running Load', { min: 50, max: 500000 });
      if (runningLoad.error) return { error: runningLoad.error };
      const surgeLoad = parseNum(values, 'surgeLoad', 'Starting Surge Load', { min: 0, max: 500000, allowZero: true });
      if (surgeLoad.error) return { error: surgeLoad.error };
      const powerFactor = parseNum(values, 'powerFactor', 'Power Factor', { min: 0.6, max: 1.0 });
      if (powerFactor.error) return { error: powerFactor.error };
      const safetyMargin = parseNum(values, 'safetyMargin', 'Safety Margin', { min: 10, max: 50 });
      if (safetyMargin.error) return { error: safetyMargin.error };

      const designContinuousW = runningLoad.value * (1 + safetyMargin.value / 100);
      const requiredVa = designContinuousW / powerFactor.value;
      const requiredKva = requiredVa / 1000;
      const requiredPeakSurgeW = runningLoad.value + surgeLoad.value;

      const standardKvaTiers = [1, 1.5, 2, 3, 3.5, 5, 6, 7.5, 10, 15, 20, 25, 30, 50];
      const suggestedTier =
        standardKvaTiers.find((t) => t >= requiredKva) || Math.ceil(requiredKva / 5) * 5;

      return {
        result: {
          headlineLabel: 'Estimated Solar Inverter Rating',
          headlineValue: `${fmtNum(requiredKva, 2)} kVA (${Math.ceil(designContinuousW).toLocaleString()} W)`,
          headlineSubtext: `Suggested standard inverter size: ${suggestedTier} kVA (must support ≥ ${Math.ceil(requiredPeakSurgeW).toLocaleString()} W surge)`,
          metrics: [
            { label: 'Recommended Rating (VA)', value: `${Math.ceil(requiredVa).toLocaleString()} VA`, sublabel: `${fmtNum(requiredKva, 2)} kVA`, highlight: true },
            { label: 'Continuous Output (W)', value: `${Math.ceil(designContinuousW).toLocaleString()} W`, sublabel: `Includes ${safetyMargin.value}% margin` },
            { label: 'Required Surge Capacity', value: `${Math.ceil(requiredPeakSurgeW).toLocaleString()} W`, sublabel: 'Motor/compressor startup' },
            { label: 'Nearest Standard Tier', value: `${suggestedTier} kVA`, sublabel: `at ${powerFactor.value} PF` },
          ],
          breakdownTitle: 'Inverter Sizing Breakdown (Estimate)',
          breakdownRows: [
            { label: 'Simultaneous Running Load', value: `${runningLoad.value.toLocaleString()} W` },
            { label: `Safety Headroom (${safetyMargin.value}%)`, value: `+${Math.round(runningLoad.value * (safetyMargin.value / 100)).toLocaleString()} W` },
            { label: 'Minimum Continuous Wattage', value: `${Math.ceil(designContinuousW).toLocaleString()} W` },
            { label: 'Apparent Power (W ÷ Power Factor)', value: `${Math.ceil(requiredVa).toLocaleString()} VA (${fmtNum(requiredKva, 2)} kVA)` },
            { label: 'Short-Duration Peak Surge', value: `${Math.ceil(requiredPeakSurgeW).toLocaleString()} W` },
          ],
          assumptions: [
            'Most residential solar inverters are rated in VA/kVA with a power factor between 0.8 and 1.0.',
            'Inductive appliances (pumps, refrigerators, air conditioners) draw 2× to 3× their running wattage for a few seconds during startup.',
          ],
        },
      };
    }

    case 'solar-charge-controller-calculator': {
      const arrayWatts = parseNum(values, 'arrayWatts', 'Total Solar Array Wattage', { min: 10, max: 200000 });
      if (arrayWatts.error) return { error: arrayWatts.error };
      const batteryVoltage = parseNum(values, 'batteryVoltage', 'Battery Bank Voltage', { min: 12, max: 96 });
      if (batteryVoltage.error) return { error: batteryVoltage.error };
      const safetyFactor = parseNum(values, 'safetyFactor', 'Safety Oversizing Margin', { min: 10, max: 50 });
      if (safetyFactor.error) return { error: safetyFactor.error };
      const controllerType = values.controllerType || 'MPPT';

      const nominalAmps = arrayWatts.value / batteryVoltage.value;
      const recommendedAmps = nominalAmps * (1 + safetyFactor.value / 100);
      const standardAmps = [10, 20, 30, 40, 50, 60, 80, 100, 120, 150];
      const suggestedTier =
        standardAmps.find((a) => a >= recommendedAmps) || Math.ceil(recommendedAmps / 20) * 20;

      return {
        result: {
          headlineLabel: `Recommended ${controllerType} Charge Controller`,
          headlineValue: `${Math.ceil(recommendedAmps)} A (Suggest ${suggestedTier}A unit)`,
          headlineSubtext: `For ${arrayWatts.value.toLocaleString()} W solar array charging a ${batteryVoltage.value}V battery bank`,
          metrics: [
            { label: 'Suggested Standard Size', value: `${suggestedTier} A`, sublabel: `${controllerType} controller`, highlight: true },
            { label: 'Calculated Min Rating', value: `${fmtNum(recommendedAmps, 1)} A`, sublabel: `Includes ${safetyFactor.value}% safety factor` },
            { label: 'Nominal Charging Current', value: `${fmtNum(nominalAmps, 1)} A`, sublabel: 'Array W ÷ Battery V' },
            { label: 'System Battery Bus', value: `${batteryVoltage.value} V DC`, sublabel: 'Nominal bank voltage' },
          ],
          breakdownTitle: 'Charge Controller Calculation (Estimate)',
          breakdownRows: [
            { label: 'Solar Array DC Power', value: `${arrayWatts.value.toLocaleString()} W` },
            { label: 'Battery Bank Nominal Voltage', value: `${batteryVoltage.value} V` },
            { label: 'Base Current (I = P / V)', value: `${fmtNum(nominalAmps, 2)} A` },
            { label: `With ${safetyFactor.value}% Safety Margin`, value: `${fmtNum(recommendedAmps, 2)} A` },
            { label: 'Controller Technology', value: controllerType === 'MPPT' ? 'MPPT (Higher efficiency, tracks Vmp)' : 'PWM (Lower cost, requires panel V ≈ battery V)' },
          ],
          assumptions: [
            'The 25% standard safety margin protects against cold-weather irradiance spikes and edge-of-cloud surges.',
            'Always also verify that total series string Open-Circuit Voltage (Voc) at coldest ambient temperature stays below the controller Max PV Input Voltage.',
          ],
        },
      };
    }

    case 'solar-panel-angle-calculator': {
      const lat = parseNum(values, 'latitude', 'Location Latitude', { min: -66, max: 66, allowZero: true });
      if (lat.error) return { error: lat.error };
      const preference = values.preference || 'annual';

      const absLat = Math.abs(lat.value);
      const isNorthern = lat.value >= 0;
      const azimuth = absLat < 1 ? 'Flat / Slight 5°–10° tilt for rain runoff' : isNorthern ? 'True South (180°)' : 'True North (0°)';

      const fixedAnnualTilt = Math.max(10, Math.min(60, absLat < 25 ? absLat * 0.87 : absLat * 0.76 + 3.1));
      const summerTilt = Math.max(5, absLat - 15);
      const winterTilt = Math.min(65, absLat + 15);

      const primaryAngle =
        preference === 'summer' ? summerTilt : preference === 'winter' ? winterTilt : fixedAnnualTilt;
      const primaryTitle =
        preference === 'summer'
          ? 'Estimated Optimal Summer Tilt Angle'
          : preference === 'winter'
          ? 'Estimated Optimal Winter Tilt Angle'
          : 'Estimated Year-Round Fixed Tilt Angle';

      return {
        result: {
          headlineLabel: primaryTitle,
          headlineValue: `${fmtNum(primaryAngle, 1)}°`,
          headlineSubtext: `Recommended facing direction: ${azimuth} (Latitude: ${fmtNum(lat.value, 2)}° ${isNorthern ? 'N' : 'S'})`,
          metrics: [
            { label: 'Year-Round Fixed Tilt', value: `${fmtNum(fixedAnnualTilt, 1)}°`, sublabel: 'Balanced annual output', highlight: true },
            { label: 'Summer Tilt', value: `${fmtNum(summerTilt, 1)}°`, sublabel: 'Flatter for high sun' },
            { label: 'Winter Tilt', value: `${fmtNum(winterTilt, 1)}°`, sublabel: 'Steeper for low sun' },
            { label: 'Compass Direction', value: isNorthern ? 'True South' : 'True North', sublabel: isNorthern ? '180° Azimuth' : '0° Azimuth' },
          ],
          breakdownTitle: 'Preliminary Tilt & Azimuth Guide (Estimate)',
          breakdownRows: [
            { label: 'Entered Latitude', value: `${fmtNum(absLat, 2)}° ${isNorthern ? 'North' : 'South'}` },
            { label: 'Optimal Fixed Annual Angle', value: `${fmtNum(fixedAnnualTilt, 1)}° from horizontal` },
            { label: 'Spring / Autumn Equinox Angle', value: `${fmtNum(Math.max(10, absLat), 1)}°` },
            { label: 'Minimum Self-Cleaning Tilt', value: '10°–15° (helps rainwater wash dust off)' },
          ],
          assumptions: [
            'Preliminary estimate based on latitude geometry only; optimum real-world tilt also depends on local seasonal cloud cover, shading obstacles, wind load, and roof pitch.',
            'A minimum tilt of 10° is generally recommended even near the equator to enable rainwater runoff and prevent dust pooling.',
          ],
        },
      };
    }

    case 'daily-electricity-consumption-calculator': {
      const currency = values.currency || 'INR';
      const tariff = parseNum(values, 'tariff', 'Electricity Tariff', { min: 0, max: 1000, allowZero: true });
      if (tariff.error) return { error: tariff.error };

      const list = appliances || [];
      if (list.length === 0) {
        return { error: 'Please add at least one appliance to calculate electricity consumption.' };
      }

      let dailyWh = 0;
      let peakWatts = 0;
      const itemShares: { label: string; itemDailyWh: number; note: string }[] = [];

      list.forEach((item) => {
        const w = Math.max(0, Number(item.watts) || 0);
        const q = Math.max(0, Number(item.quantity) || 0);
        const h = Math.min(24, Math.max(0, Number(item.hoursPerDay) || 0));
        const itemDailyWh = w * q * h;
        dailyWh += itemDailyWh;
        peakWatts += w * q;
        itemShares.push({
          label: `${item.name || 'Appliance'} (${q} × ${w}W × ${h}h)`,
          itemDailyWh,
          note: `${Math.round(itemDailyWh).toLocaleString()} Wh`,
        });
      });

      if (dailyWh <= 0) {
        return { error: 'Please enter valid wattage, quantity, and hours (> 0) for at least one appliance.' };
      }

      const rows = itemShares.map((row) => ({
        label: row.label,
        value: `${fmtNum(row.itemDailyWh / 1000, 2)} kWh/day`,
        note: `${row.note} (${((row.itemDailyWh / dailyWh) * 100).toFixed(0)}%)`,
        barPct: Math.round((row.itemDailyWh / dailyWh) * 100),
      }));

      const dailyKwh = dailyWh / 1000;
      const monthlyKwh = dailyKwh * 30;
      const yearlyKwh = dailyKwh * 365;
      const monthlyCost = monthlyKwh * tariff.value;
      const yearlyCost = yearlyKwh * tariff.value;

      return {
        result: {
          headlineLabel: 'Estimated Daily Electricity Consumption',
          headlineValue: `${fmtNum(dailyKwh, 2)} kWh / day`,
          headlineSubtext: `${fmtNum(monthlyKwh, 0)} kWh/month • ${fmtNum(yearlyKwh, 0)} kWh/year (Est. monthly bill: ${fmtCurrency(monthlyCost, currency, 0)})`,
          metrics: [
            { label: 'Daily Consumption', value: `${fmtNum(dailyKwh, 2)} kWh`, sublabel: `${Math.round(dailyWh).toLocaleString()} Wh/day`, highlight: true },
            { label: 'Monthly Consumption', value: `${fmtNum(monthlyKwh, 1)} kWh`, sublabel: '30-day estimate' },
            { label: 'Yearly Consumption', value: `${fmtNum(yearlyKwh, 0)} kWh`, sublabel: '365-day estimate' },
            { label: 'Est. Monthly Energy Cost', value: fmtCurrency(monthlyCost, currency, 0), sublabel: `${fmtCurrency(yearlyCost, currency, 0)} / year` },
          ],
          breakdownTitle: 'Appliance-by-Appliance Load Breakdown (Estimate)',
          breakdownRows: [
            ...rows,
            { label: 'Total Connected Load (If All Run Together)', value: `${peakWatts.toLocaleString()} W (${fmtNum(peakWatts / 1000, 2)} kW)` },
          ],
          assumptions: [
            'Cycling appliances (like refrigerators and inverter ACs) consume less than rated peak wattage continuously; use average running wattage or duty-adjusted hours.',
            'Electricity bill estimate multiplies kWh by your flat entered tariff and excludes slab tiers or fixed meter charges.',
          ],
        },
      };
    }

    case 'solar-vs-electricity-bill-savings-calculator': {
      const currency = values.currency || 'INR';
      const monthlyBill = parseNum(values, 'monthlyBill', 'Current Monthly Electricity Bill', { min: 1 });
      if (monthlyBill.error) return { error: monthlyBill.error };
      const rateIncrease = parseNum(values, 'rateIncrease', 'Annual Utility Rate Increase', { min: 0, max: 20, allowZero: true });
      if (rateIncrease.error) return { error: rateIncrease.error };
      const solarCost = parseNum(values, 'solarCost', 'Solar System Net Cost', { min: 100 });
      if (solarCost.error) return { error: solarCost.error };
      const offsetPct = parseNum(values, 'offsetPct', 'Estimated Solar Bill Offset', { min: 10, max: 100 });
      if (offsetPct.error) return { error: offsetPct.error };
      const annualMaint = parseNum(values, 'annualMaint', 'Annual Solar Maintenance', { min: 0, allowZero: true });
      if (annualMaint.error) return { error: annualMaint.error };
      const years = parseNum(values, 'years', 'Comparison Period (Years)', { min: 5, max: 30 });
      if (years.error) return { error: years.error };

      let gridTotal = 0;
      let solarOngoingTotal = solarCost.value;
      const rawMilestones: { label: string; grid: number; solar: number }[] = [];

      for (let y = 1; y <= years.value; y++) {
        const yrGrid = monthlyBill.value * 12 * Math.pow(1 + rateIncrease.value / 100, y - 1);
        const effOffset = Math.min(1, (offsetPct.value / 100) * Math.pow(0.995, y - 1));
        const yrRemainingGrid = yrGrid * (1 - effOffset);
        const yrMaint = annualMaint.value * Math.pow(1.03, y - 1);

        gridTotal += yrGrid;
        solarOngoingTotal += yrRemainingGrid + yrMaint;

        if (y === 1 || y === 5 || y === 10 || y === 15 || y === years.value) {
          rawMilestones.push({
            label: `Year ${y} Cumulative`,
            grid: gridTotal,
            solar: solarOngoingTotal,
          });
        }
      }

      const milestones = rawMilestones.map((m) => ({
        label: m.label,
        value: `Grid: ${fmtCurrency(m.grid, currency, 0)} vs Solar: ${fmtCurrency(m.solar, currency, 0)}`,
        note: `Net diff: ${fmtCurrency(m.grid - m.solar, currency, 0)}`,
        barPct: Math.min(100, Math.round((m.solar / Math.max(m.grid, m.solar, 1)) * 100)),
      }));

      const netSavings = gridTotal - solarOngoingTotal;
      const pctSaved = (netSavings / gridTotal) * 100;

      return {
        result: {
          headlineLabel: `Estimated ${years.value}-Year Net Savings vs Grid`,
          headlineValue: fmtCurrency(netSavings, currency, 0),
          headlineSubtext: `Estimated ${fmtNum(pctSaved, 1)}% reduction in total electricity spend over ${years.value} years`,
          metrics: [
            { label: 'Without Solar (Grid Only)', value: fmtCurrency(gridTotal, currency, 0), sublabel: `${years.value}-year projection`, highlight: true },
            { label: 'Total Spend With Solar', value: fmtCurrency(solarOngoingTotal, currency, 0), sublabel: 'System + residual bills + maint' },
            { label: 'Estimated Net Savings', value: fmtCurrency(netSavings, currency, 0), sublabel: 'Grid spend minus solar spend' },
            { label: 'Average Annual Savings', value: fmtCurrency(netSavings / years.value, currency, 0), sublabel: 'Per year average' },
          ],
          breakdownTitle: 'Grid vs. Solar Cumulative Comparison (Estimate)',
          breakdownRows: milestones,
          assumptions: [
            `Compares staying 100% on utility power (escalating at ${rateIncrease.value}%/yr) against installing solar upfront.`,
            'Accounts for 0.5%/yr gradual solar output degradation and 3%/yr maintenance inflation.',
            'Figures are estimates for comparison planning and do not guarantee future utility rates or savings.',
          ],
        },
      };
    }

    case 'off-grid-solar-system-calculator': {
      const dailyKwh = parseNum(values, 'dailyKwh', 'Daily Energy Consumption', { min: 0.2, max: 500 });
      if (dailyKwh.error) return { error: dailyKwh.error };
      const peakLoadW = parseNum(values, 'peakLoadW', 'Peak Simultaneous Load', { min: 50, max: 100000 });
      if (peakLoadW.error) return { error: peakLoadW.error };
      const sunHours = parseNum(values, 'peakSunHours', 'Peak Sun Hours', { min: 1.5, max: 10 });
      if (sunHours.error) return { error: sunHours.error };
      const autonomyDays = parseNum(values, 'autonomyDays', 'Days of Battery Autonomy', { min: 1, max: 10 });
      if (autonomyDays.error) return { error: autonomyDays.error };
      const voltage = parseNum(values, 'batteryVoltage', 'Battery Bank Voltage', { min: 12, max: 96 });
      if (voltage.error) return { error: voltage.error };
      const dod = parseNum(values, 'dod', 'Battery Depth of Discharge', { min: 40, max: 95 });
      if (dod.error) return { error: dod.error };
      const sysEff = parseNum(values, 'sysEff', 'Overall Off-Grid Efficiency', { min: 55, max: 90 });
      if (sysEff.error) return { error: sysEff.error };

      const solarKw = dailyKwh.value / (sunHours.value * (sysEff.value / 100));
      const panelCount540 = Math.ceil((solarKw * 1000) / 540);
      const batteryKwh = (dailyKwh.value * autonomyDays.value) / ((dod.value / 100) * 0.88);
      const batteryAh = (batteryKwh * 1000) / voltage.value;
      const inverterKva = (peakLoadW.value * 1.25) / (0.8 * 1000);
      const mpptAmps = ((solarKw * 1000) / voltage.value) * 1.25;

      return {
        result: {
          headlineLabel: 'Estimated Complete Off-Grid System Blueprint',
          headlineValue: `${fmtNum(solarKw, 2)} kW Solar + ${fmtNum(batteryKwh, 1)} kWh Battery`,
          headlineSubtext: `Paired with ~${fmtNum(inverterKva, 1)} kVA inverter and ~${Math.ceil(mpptAmps)}A MPPT controller at ${voltage.value}V DC`,
          metrics: [
            { label: 'Solar Array Capacity', value: `${fmtNum(solarKw, 2)} kW`, sublabel: `~${panelCount540} × 540W panels`, highlight: true },
            { label: 'Battery Bank Size', value: `${fmtNum(batteryKwh, 1)} kWh`, sublabel: `${Math.ceil(batteryAh)} Ah @ ${voltage.value}V` },
            { label: 'Off-Grid Inverter', value: `${fmtNum(inverterKva, 1)} kVA`, sublabel: `For ${peakLoadW.value}W peak load` },
            { label: 'MPPT Charge Controller', value: `${Math.ceil(mpptAmps)} A`, sublabel: 'Includes 25% safety margin' },
          ],
          breakdownTitle: 'Off-Grid Component Specifications (Estimate)',
          breakdownRows: [
            { label: 'Daily Load Requirement', value: `${fmtNum(dailyKwh.value, 2)} kWh/day` },
            { label: 'Solar Array Size (DC)', value: `${fmtNum(solarKw, 2)} kW (${panelCount540} panels @ 540W)` },
            { label: `Battery Storage (${autonomyDays.value}d autonomy)`, value: `${fmtNum(batteryKwh, 2)} kWh (${Math.ceil(batteryAh)} Ah @ ${voltage.value}V)` },
            { label: 'Recommended Inverter Rating', value: `${fmtNum(inverterKva, 2)} kVA (Pure Sine Wave)` },
            { label: 'Recommended MPPT Controller', value: `${Math.ceil(mpptAmps)} A @ ${voltage.value}V` },
          ],
          assumptions: [
            `Uses ${sysEff.value}% overall off-grid efficiency (accounting for charge controller, battery round-trip, and inverter losses).`,
            'For winter-critical off-grid homes, enter worst-month Peak Sun Hours rather than the annual average.',
          ],
        },
      };
    }

    case 'solar-system-maintenance-cost-calculator': {
      const currency = values.currency || 'INR';
      const systemKw = parseNum(values, 'systemKw', 'System Capacity (kW)', { min: 0.2, max: 5000 });
      if (systemKw.error) return { error: systemKw.error };
      const cleaningCost = parseNum(values, 'cleaningCost', 'Cost per Cleaning Visit', { min: 0, allowZero: true });
      if (cleaningCost.error) return { error: cleaningCost.error };
      const cleaningsPerYear = parseNum(values, 'cleaningsPerYear', 'Cleaning Visits per Year', { min: 0, max: 52, allowZero: true });
      if (cleaningsPerYear.error) return { error: cleaningsPerYear.error };
      const inspectionCost = parseNum(values, 'inspectionCost', 'Annual Inspection / AMC Fee', { min: 0, allowZero: true });
      if (inspectionCost.error) return { error: inspectionCost.error };
      const repairReserve = parseNum(values, 'repairReserve', 'Annual Minor Repair Reserve', { min: 0, allowZero: true });
      if (repairReserve.error) return { error: repairReserve.error };
      const inverterReplaceCost = parseNum(values, 'inverterReplaceCost', 'Future Inverter Replacement Cost', { min: 0, allowZero: true });
      if (inverterReplaceCost.error) return { error: inverterReplaceCost.error };
      const inverterCycle = parseNum(values, 'inverterCycle', 'Inverter Lifespan (Years)', { min: 5, max: 25 });
      if (inverterCycle.error) return { error: inverterCycle.error };

      const annualCleaning = cleaningCost.value * cleaningsPerYear.value;
      const routineAnnual = annualCleaning + inspectionCost.value + repairReserve.value;
      const amortizedInverter = inverterReplaceCost.value / inverterCycle.value;
      const totalEffectiveAnnual = routineAnnual + amortizedInverter;
      const replacementsIn25Yr = Math.floor(24 / inverterCycle.value);
      const total25Yr = routineAnnual * 25 + replacementsIn25Yr * inverterReplaceCost.value;
      const perKwYear = totalEffectiveAnnual / systemKw.value;
      const pct = (v: number) => (totalEffectiveAnnual > 0 ? Math.round((v / totalEffectiveAnnual) * 100) : 0);

      return {
        result: {
          headlineLabel: 'Estimated Annual Maintenance Budget',
          headlineValue: `${fmtCurrency(totalEffectiveAnnual, currency, 0)} / year`,
          headlineSubtext: `Routine upkeep: ${fmtCurrency(routineAnnual, currency, 0)}/yr + Replacement reserve: ${fmtCurrency(amortizedInverter, currency, 0)}/yr`,
          metrics: [
            { label: 'Routine Annual Cost', value: fmtCurrency(routineAnnual, currency, 0), sublabel: 'Cleaning, inspection & repairs', highlight: true },
            { label: 'Inverter Reserve / Yr', value: fmtCurrency(amortizedInverter, currency, 0), sublabel: `Every ${inverterCycle.value} years` },
            { label: 'Cost per kW / Year', value: fmtCurrency(perKwYear, currency, 0), sublabel: `For ${systemKw.value} kW array` },
            { label: 'Est. 25-Year Total', value: fmtCurrency(total25Yr, currency, 0), sublabel: `Includes ${replacementsIn25Yr} inverter swap(s)` },
          ],
          breakdownTitle: 'Annual Solar Maintenance Breakdown (Estimate)',
          breakdownRows: [
            { label: `Panel Cleaning (${cleaningsPerYear.value}×/year)`, value: fmtCurrency(annualCleaning, currency, 0), barPct: pct(annualCleaning) },
            { label: 'Annual Professional Inspection / AMC', value: fmtCurrency(inspectionCost.value, currency, 0), barPct: pct(inspectionCost.value) },
            { label: 'Minor Repairs & Hardware Reserve', value: fmtCurrency(repairReserve.value, currency, 0), barPct: pct(repairReserve.value) },
            { label: 'Amortized Inverter Replacement', value: fmtCurrency(amortizedInverter, currency, 0), note: `${fmtCurrency(inverterReplaceCost.value, currency, 0)} ÷ ${inverterCycle.value} yrs`, barPct: pct(amortizedInverter) },
            { label: 'Effective Annual Total', value: fmtCurrency(totalEffectiveAnnual, currency, 0), barPct: 100 },
          ],
          assumptions: [
            'Most residential string inverters last 8–12 years while Tier-1 solar panels carry 25-year performance warranties.',
            'Dusty or coastal environments may require more frequent cleaning visits to prevent soiling yield drops.',
          ],
        },
      };
    }

    case 'solar-panel-area-calculator': {
      const panelCount = parseNum(values, 'panelCount', 'Number of Solar Panels', { min: 1, max: 10000 });
      if (panelCount.error) return { error: panelCount.error };
      const panelLength = parseNum(values, 'panelLength', 'Panel Length', { min: 0.3, max: 4 });
      if (panelLength.error) return { error: panelLength.error };
      const panelWidth = parseNum(values, 'panelWidth', 'Panel Width', { min: 0.3, max: 3 });
      if (panelWidth.error) return { error: panelWidth.error };
      const tiltAngle = parseNum(values, 'tiltAngle', 'Panel Tilt Angle', { min: 0, max: 60, allowZero: true });
      if (tiltAngle.error) return { error: tiltAngle.error };
      const spacingFactor = parseNum(values, 'spacingFactor', 'Maintenance & Row Spacing Factor', { min: 1.0, max: 2.5 });
      if (spacingFactor.error) return { error: spacingFactor.error };
      const roofAreaSqM = parseNum(values, 'roofAreaSqM', 'Available Roof Area (Optional)', { min: 0, max: 100000, allowZero: true });
      if (roofAreaSqM.error) return { error: roofAreaSqM.error };

      const singleAreaM2 = panelLength.value * panelWidth.value;
      const netPanelAreaM2 = singleAreaM2 * panelCount.value;
      const cosTilt = Math.cos((tiltAngle.value * Math.PI) / 180);
      const flatFootprintM2 = netPanelAreaM2 * cosTilt;
      const grossRoofM2 = flatFootprintM2 * spacingFactor.value;
      const grossRoofSqFt = grossRoofM2 * 10.7639;
      const netPanelSqFt = netPanelAreaM2 * 10.7639;
      const maxFitPanels =
        roofAreaSqM.value > 0
          ? Math.floor(roofAreaSqM.value / Math.max(singleAreaM2 * cosTilt * spacingFactor.value, 0.1))
          : 0;

      return {
        result: {
          headlineLabel: 'Estimated Total Shade-Free Roof Area Needed',
          headlineValue: `${fmtNum(grossRoofM2, 1)} m² (${Math.round(grossRoofSqFt).toLocaleString()} sq ft)`,
          headlineSubtext: `For ${panelCount.value} panel(s) (${fmtNum(netPanelAreaM2, 1)} m² glass area) at ${tiltAngle.value}° tilt with ${spacingFactor.value}× spacing`,
          metrics: [
            { label: 'Net Panel Surface Area', value: `${fmtNum(netPanelAreaM2, 1)} m²`, sublabel: `${Math.round(netPanelSqFt)} sq ft`, highlight: true },
            { label: 'Horizontal Footprint', value: `${fmtNum(flatFootprintM2, 1)} m²`, sublabel: `Projected at ${tiltAngle.value}° tilt` },
            { label: 'Gross Area w/ Spacing', value: `${fmtNum(grossRoofM2, 1)} m²`, sublabel: `${Math.round(grossRoofSqFt)} sq ft recommended` },
            {
              label: roofAreaSqM.value > 0 ? 'Max Panels on Your Roof' : 'Area per Panel (Gross)',
              value: roofAreaSqM.value > 0 ? `${maxFitPanels} Panels` : `${fmtNum(grossRoofM2 / panelCount.value, 2)} m²`,
              sublabel: roofAreaSqM.value > 0 ? `Within ${fmtNum(roofAreaSqM.value, 0)} m² roof` : 'Including walkways & gap',
            },
          ],
          breakdownTitle: 'Roof Space Breakdown (Estimate)',
          breakdownRows: [
            { label: 'Single Panel Footprint', value: `${fmtNum(panelLength.value, 2)} × ${fmtNum(panelWidth.value, 2)} m = ${fmtNum(singleAreaM2, 2)} m²` },
            { label: 'Net Array Glass Area', value: `${fmtNum(netPanelAreaM2, 1)} m² (${Math.round(netPanelSqFt)} sq ft)`, barPct: Math.min(100, Math.round((netPanelAreaM2 / Math.max(grossRoofM2, 0.1)) * 100)) },
            { label: 'Horizontal Tilt Projection', value: `${fmtNum(flatFootprintM2, 1)} m²`, barPct: Math.min(100, Math.round((flatFootprintM2 / Math.max(grossRoofM2, 0.1)) * 100)) },
            { label: `With ${spacingFactor.value}× Row & Walkway Factor`, value: `${fmtNum(grossRoofM2, 1)} m²`, barPct: 100 },
          ],
          assumptions: [
            'Flat rooftop tilted arrays require row-to-row spacing (typically 1.3×–1.6×) to minimize morning/winter self-shading.',
            'Keep clear perimeter walkways around obstacles such as water tanks, AC condensers, skylights, and parapet walls.',
          ],
        },
      };
    }

    case 'solar-panel-efficiency-calculator': {
      const powerW = parseNum(values, 'panelPowerW', 'Rated Panel Output (W)', { min: 10, max: 1500 });
      if (powerW.error) return { error: powerW.error };
      const lengthM = parseNum(values, 'lengthM', 'Panel Length', { min: 0.2, max: 5 });
      if (lengthM.error) return { error: lengthM.error };
      const widthM = parseNum(values, 'widthM', 'Panel Width', { min: 0.2, max: 5 });
      if (widthM.error) return { error: widthM.error };
      const irradiance = parseNum(values, 'irradiance', 'Test Solar Irradiance', { min: 100, max: 1500 });
      if (irradiance.error) return { error: irradiance.error };
      const tempCoeff = parseNum(values, 'tempCoeff', 'Temperature Coefficient', { min: 0.1, max: 0.7 });
      if (tempCoeff.error) return { error: tempCoeff.error };
      const cellTemp = parseNum(values, 'cellTemp', 'Operating Cell Temperature', { min: 0, max: 85, allowZero: true });
      if (cellTemp.error) return { error: cellTemp.error };

      const areaM2 = lengthM.value * widthM.value;
      const stcEffPct = (powerW.value / (areaM2 * irradiance.value)) * 100;
      const tempDelta = cellTemp.value - 25;
      const thermalFactor = 1 - (tempCoeff.value / 100) * tempDelta;
      const fieldPowerW = Math.max(0, powerW.value * thermalFactor);
      const fieldEffPct = Math.max(0, stcEffPct * thermalFactor);
      const powerDensity = powerW.value / areaM2;

      return {
        result: {
          headlineLabel: 'Estimated Solar Panel Efficiency',
          headlineValue: `${fmtNum(stcEffPct, 2)}%`,
          headlineSubtext: `Power density: ${fmtNum(powerDensity, 0)} W/m² • Estimated real-world efficiency at ${cellTemp.value}°C: ${fmtNum(fieldEffPct, 2)}%`,
          metrics: [
            { label: 'STC Module Efficiency', value: `${fmtNum(stcEffPct, 2)}%`, sublabel: `at ${irradiance.value} W/m²`, highlight: true },
            { label: 'Field Efficiency (@ Temp)', value: `${fmtNum(fieldEffPct, 2)}%`, sublabel: `at ${cellTemp.value}°C cell temp` },
            { label: 'Est. Field Power Output', value: `${fmtNum(fieldPowerW, 1)} W`, sublabel: `Down from ${powerW.value} W STC` },
            { label: 'Power Density', value: `${fmtNum(powerDensity, 0)} W/m²`, sublabel: `Area: ${fmtNum(areaM2, 2)} m²` },
          ],
          breakdownTitle: 'Efficiency & Temperature Impact (Estimate)',
          breakdownRows: [
            { label: 'Module Surface Area', value: `${fmtNum(lengthM.value, 2)} m × ${fmtNum(widthM.value, 2)} m = ${fmtNum(areaM2, 2)} m²` },
            { label: 'STC Rated Efficiency', value: `${fmtNum(stcEffPct, 2)}%`, barPct: Math.min(100, Math.round((stcEffPct / 30) * 100)) },
            { label: 'Thermal Change vs 25°C', value: `${tempDelta >= 0 ? '+' : ''}${fmtNum(tempDelta, 1)}°C (${((thermalFactor - 1) * 100).toFixed(1)}% power)` },
            { label: 'Adjusted Operating Efficiency', value: `${fmtNum(fieldEffPct, 2)}%`, barPct: Math.min(100, Math.round((fieldEffPct / 30) * 100)) },
          ],
          assumptions: [
            'Modern commercial rooftop panels typically achieve 19%–23% efficiency under STC (25°C, 1,000 W/m²).',
            'Rooftop cell temperatures frequently reach 50°C–65°C in hot climates, reducing real-world output by 8%–16%.',
          ],
        },
      };
    }

    case 'solar-performance-ratio-calculator': {
      const actualKwh = parseNum(values, 'actualKwh', 'Actual Measured Energy Output', { min: 0.1, max: 10000000 });
      if (actualKwh.error) return { error: actualKwh.error };
      const capacityKw = parseNum(values, 'capacityKw', 'Installed Solar Capacity', { min: 0.1, max: 50000 });
      if (capacityKw.error) return { error: capacityKw.error };
      const irradianceKwhM2 = parseNum(values, 'irradianceKwhM2', 'Total Solar Irradiation (Period)', { min: 0.5, max: 5000 });
      if (irradianceKwhM2.error) return { error: irradianceKwhM2.error };

      const theoreticalKwh = capacityKw.value * irradianceKwhM2.value;
      const prPct = (actualKwh.value / theoreticalKwh) * 100;
      const lossPct = Math.max(0, 100 - prPct);
      const lostKwh = Math.max(0, theoreticalKwh - actualKwh.value);
      const statusLabel =
        prPct >= 82
          ? 'Excellent Performance'
          : prPct >= 75
          ? 'Healthy / Typical Rooftop'
          : prPct >= 65
          ? 'Moderate Losses — Check Dust/Shade'
          : 'Low PR — Inspection Recommended';

      return {
        result: {
          headlineLabel: 'Estimated Solar Performance Ratio (PR)',
          headlineValue: `${fmtNum(prPct, 1)}%`,
          headlineSubtext: `${statusLabel} • Actual ${fmtNum(actualKwh.value, 0)} kWh vs Theoretical ${fmtNum(theoreticalKwh, 0)} kWh`,
          metrics: [
            { label: 'Performance Ratio', value: `${fmtNum(prPct, 1)}%`, sublabel: statusLabel, highlight: true },
            { label: 'Total System Loss', value: `${fmtNum(lossPct, 1)}%`, sublabel: `${fmtNum(lostKwh, 0)} kWh lost` },
            { label: 'Theoretical Max Yield', value: `${fmtNum(theoreticalKwh, 0)} kWh`, sublabel: 'At 100% STC ideal' },
            { label: 'Specific Yield (Period)', value: `${fmtNum(actualKwh.value / capacityKw.value, 1)} kWh/kW`, sublabel: 'Per installed kW' },
          ],
          breakdownTitle: 'Actual vs Theoretical Yield (Estimate)',
          breakdownRows: [
            { label: 'Theoretical Irradiation Yield', value: `${fmtNum(theoreticalKwh, 0)} kWh`, barPct: 100 },
            { label: 'Actual Measured AC Yield', value: `${fmtNum(actualKwh.value, 0)} kWh`, barPct: Math.min(100, Math.round(prPct)) },
            { label: 'Combined Losses (Heat, Inverter, Dust, Wire)', value: `${fmtNum(lostKwh, 0)} kWh (${fmtNum(lossPct, 1)}%)`, barPct: Math.min(100, Math.round(lossPct)) },
          ],
          assumptions: [
            'Performance Ratio (PR) benchmarks actual AC output against ideal STC output for the same solar irradiation.',
            'Well-maintained grid-tied rooftop systems typically achieve 75%–85% PR; higher heat and dust lower PR.',
          ],
        },
      };
    }

    case 'solar-panel-cleaning-cost-calculator': {
      const currency = values.currency || 'INR';
      const systemKw = parseNum(values, 'systemKw', 'Solar System Capacity', { min: 0.2, max: 10000 });
      if (systemKw.error) return { error: systemKw.error };
      const annualGenKwh = parseNum(values, 'annualGenKwh', 'Annual Generation (Clean Baseline)', { min: 100, max: 50000000 });
      if (annualGenKwh.error) return { error: annualGenKwh.error };
      const tariff = parseNum(values, 'tariff', 'Electricity Tariff / Feed-in Value', { min: 0.01, max: 1000 });
      if (tariff.error) return { error: tariff.error };
      const dustLossPct = parseNum(values, 'dustLossPct', 'Estimated Dust / Soiling Loss', { min: 0, max: 45, allowZero: true });
      if (dustLossPct.error) return { error: dustLossPct.error };
      const costPerVisit = parseNum(values, 'costPerVisit', 'Cost per Cleaning Visit', { min: 0, allowZero: true });
      if (costPerVisit.error) return { error: costPerVisit.error };
      const visitsPerYear = parseNum(values, 'visitsPerYear', 'Cleaning Visits per Year', { min: 1, max: 52 });
      if (visitsPerYear.error) return { error: visitsPerYear.error };

      const annualCleaningCost = costPerVisit.value * visitsPerYear.value;
      const lostKwhNoClean = annualGenKwh.value * (dustLossPct.value / 100);
      const lostValueNoClean = lostKwhNoClean * tariff.value;
      const recoverableValue = lostValueNoClean * 0.85;
      const netAnnualBenefit = recoverableValue - annualCleaningCost;
      const costPerKwVisit = costPerVisit.value / systemKw.value;

      return {
        result: {
          headlineLabel: 'Estimated Annual Cleaning Cost vs Benefit',
          headlineValue: fmtCurrency(annualCleaningCost, currency, 0),
          headlineSubtext: `Estimated dust-recovered energy value: ${fmtCurrency(recoverableValue, currency, 0)}/yr (Net gain: ${fmtCurrency(netAnnualBenefit, currency, 0)}/yr)`,
          metrics: [
            { label: 'Annual Cleaning Spend', value: fmtCurrency(annualCleaningCost, currency, 0), sublabel: `${visitsPerYear.value} visit(s)/yr`, highlight: true },
            { label: 'Est. Value Recovered', value: fmtCurrency(recoverableValue, currency, 0), sublabel: `~${fmtNum(lostKwhNoClean * 0.85, 0)} kWh saved` },
            { label: 'Net Annual Gain', value: fmtCurrency(netAnnualBenefit, currency, 0), sublabel: netAnnualBenefit >= 0 ? 'Positive ROI cleaning' : 'Consider DIY or fewer visits' },
            { label: 'Cost / kW per Visit', value: fmtCurrency(costPerKwVisit, currency, 0), sublabel: `For ${systemKw.value} kW plant` },
          ],
          breakdownTitle: 'Soiling Loss vs Cleaning Budget (Estimate)',
          breakdownRows: [
            { label: 'Est. Energy Lost to Dust (Uncleaned)', value: `${fmtNum(lostKwhNoClean, 0)} kWh (${fmtCurrency(lostValueNoClean, currency, 0)})`, barPct: 100 },
            { label: 'Est. Recoverable Value (85% eff.)', value: fmtCurrency(recoverableValue, currency, 0), barPct: 85 },
            { label: 'Annual Paid Cleaning Expense', value: fmtCurrency(annualCleaningCost, currency, 0), barPct: Math.min(100, Math.round((annualCleaningCost / Math.max(lostValueNoClean, 1)) * 100)) },
          ],
          assumptions: [
            'Assumes scheduled gentle water cleaning recovers ~85% of avoidable soiling/dust generation losses.',
            'Rinse panels during cool morning or evening hours and avoid harsh chemicals or abrasive brushes.',
          ],
        },
      };
    }

    case 'solar-business-profit-calculator': {
      const currency = values.currency || 'INR';
      const capacityKw = parseNum(values, 'capacityKw', 'Commercial Plant Capacity', { min: 1, max: 50000 });
      if (capacityKw.error) return { error: capacityKw.error };
      const capex = parseNum(values, 'capex', 'Total Project Capital Cost', { min: 100 });
      if (capex.error) return { error: capex.error };
      const annualGenKwh = parseNum(values, 'annualGenKwh', 'Year-1 Solar Generation', { min: 100 });
      if (annualGenKwh.error) return { error: annualGenKwh.error };
      const tariffOrPpa = parseNum(values, 'tariffOrPpa', 'PPA Rate / Avoided Tariff', { min: 0.01, max: 1000 });
      if (tariffOrPpa.error) return { error: tariffOrPpa.error };
      const annualOpex = parseNum(values, 'annualOpex', 'Annual O&M + Insurance (OPEX)', { min: 0, allowZero: true });
      if (annualOpex.error) return { error: annualOpex.error };
      const years = parseNum(values, 'years', 'Contract / Project Life', { min: 5, max: 30 });
      if (years.error) return { error: years.error };

      const year1Revenue = annualGenKwh.value * tariffOrPpa.value;
      const year1NetProfit = year1Revenue - annualOpex.value;
      let totalRevenue = 0;
      let totalOpex = 0;
      for (let y = 0; y < years.value; y++) {
        totalRevenue += year1Revenue * Math.pow(0.995, y);
        totalOpex += annualOpex.value * Math.pow(1.03, y);
      }
      const totalNetProfit = totalRevenue - totalOpex - capex.value;
      const roiPct = (totalNetProfit / capex.value) * 100;
      const simplePayback = year1NetProfit > 0 ? capex.value / year1NetProfit : 999;

      return {
        result: {
          headlineLabel: `Estimated ${years.value}-Year Net Business Profit`,
          headlineValue: fmtCurrency(totalNetProfit, currency, 0),
          headlineSubtext: `Total ROI: ${fmtNum(roiPct, 1)}% • Year-1 net operating cash flow: ${fmtCurrency(year1NetProfit, currency, 0)}`,
          metrics: [
            { label: 'Year-1 Gross Revenue', value: fmtCurrency(year1Revenue, currency, 0), sublabel: `${fmtNum(annualGenKwh.value, 0)} kWh output`, highlight: true },
            { label: 'Year-1 Net Operating Profit', value: fmtCurrency(year1NetProfit, currency, 0), sublabel: 'Revenue minus OPEX' },
            { label: 'Simple Payback', value: year1NetProfit > 0 ? `${fmtNum(simplePayback, 1)} Years` : 'N/A', sublabel: 'Before financing/taxes' },
            { label: 'Capex per kW', value: fmtCurrency(capex.value / capacityKw.value, currency, 0), sublabel: `${capacityKw.value} kW plant` },
          ],
          breakdownTitle: `${years.value}-Year Project Cashflow Summary (Estimate)`,
          breakdownRows: [
            { label: 'Cumulative Gross Revenue', value: fmtCurrency(totalRevenue, currency, 0), barPct: 100 },
            { label: 'Initial Capital Cost (CAPEX)', value: fmtCurrency(capex.value, currency, 0), barPct: Math.min(100, Math.round((capex.value / Math.max(totalRevenue, 1)) * 100)) },
            { label: 'Cumulative O&M + Insurance', value: fmtCurrency(totalOpex, currency, 0), barPct: Math.min(100, Math.round((totalOpex / Math.max(totalRevenue, 1)) * 100)) },
            { label: 'Estimated Lifetime Net Profit', value: fmtCurrency(totalNetProfit, currency, 0), barPct: Math.max(0, Math.min(100, Math.round((totalNetProfit / Math.max(totalRevenue, 1)) * 100))) },
          ],
          assumptions: [
            'Models 0.5%/year panel degradation and 3%/year OPEX inflation over the entered project duration.',
            'Excludes income tax, accelerated depreciation, land lease, and loan interest; consult a qualified financial advisor before investing.',
          ],
        },
      };
    }

    case 'solar-investment-calculator': {
      const currency = values.currency || 'INR';
      const systemCost = parseNum(values, 'systemCost', 'Total Solar Investment', { min: 100 });
      if (systemCost.error) return { error: systemCost.error };
      const downPaymentPct = parseNum(values, 'downPaymentPct', 'Down Payment Percentage', { min: 0, max: 100, allowZero: true });
      if (downPaymentPct.error) return { error: downPaymentPct.error };
      const interestRate = parseNum(values, 'interestRate', 'Annual Loan Interest Rate', { min: 0, max: 30, allowZero: true });
      if (interestRate.error) return { error: interestRate.error };
      const loanYears = parseNum(values, 'loanYears', 'Loan Tenure', { min: 1, max: 25 });
      if (loanYears.error) return { error: loanYears.error };
      const annualSavings = parseNum(values, 'annualSavings', 'Estimated Year-1 Annual Savings', { min: 1 });
      if (annualSavings.error) return { error: annualSavings.error };
      const horizonYears = parseNum(values, 'horizonYears', 'Total Analysis Horizon', { min: 5, max: 30 });
      if (horizonYears.error) return { error: horizonYears.error };

      const downPayment = systemCost.value * (downPaymentPct.value / 100);
      const loanAmount = Math.max(0, systemCost.value - downPayment);
      const monthlyRate = interestRate.value / 100 / 12;
      const totalMonths = Math.round(loanYears.value * 12);
      const monthlyEmi =
        loanAmount === 0
          ? 0
          : monthlyRate === 0
          ? loanAmount / totalMonths
          : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1);
      const totalLoanPayments = monthlyEmi * totalMonths;
      const totalInterest = Math.max(0, totalLoanPayments - loanAmount);
      const totalCostWithInterest = downPayment + totalLoanPayments;

      let totalSavings = 0;
      for (let y = 0; y < horizonYears.value; y++) {
        totalSavings += annualSavings.value * Math.pow(1.03, y) * Math.pow(0.995, y);
      }
      const netGain = totalSavings - totalCostWithInterest;
      const year1MonthlySavings = annualSavings.value / 12;

      return {
        result: {
          headlineLabel: `Estimated ${horizonYears.value}-Year Financed Net Gain`,
          headlineValue: fmtCurrency(netGain, currency, 0),
          headlineSubtext: `Monthly loan payment: ${fmtCurrency(monthlyEmi, currency, 0)}/mo vs Year-1 monthly savings: ${fmtCurrency(year1MonthlySavings, currency, 0)}/mo`,
          metrics: [
            { label: 'Est. Monthly EMI', value: fmtCurrency(monthlyEmi, currency, 0), sublabel: `${loanYears.value} yr loan @ ${interestRate.value}%`, highlight: true },
            { label: 'Down Payment', value: fmtCurrency(downPayment, currency, 0), sublabel: `${downPaymentPct.value}% upfront` },
            { label: 'Total Interest Paid', value: fmtCurrency(totalInterest, currency, 0), sublabel: `On ${fmtCurrency(loanAmount, currency, 0)} principal` },
            { label: 'Year-1 Savings / Mo', value: fmtCurrency(year1MonthlySavings, currency, 0), sublabel: 'Est. bill offset' },
          ],
          breakdownTitle: 'Financed Solar Investment Summary (Estimate)',
          breakdownRows: [
            { label: 'Principal Solar Cost', value: fmtCurrency(systemCost.value, currency, 0), barPct: Math.min(100, Math.round((systemCost.value / Math.max(totalSavings, 1)) * 100)) },
            { label: 'Cumulative Financing Interest', value: fmtCurrency(totalInterest, currency, 0), barPct: Math.min(100, Math.round((totalInterest / Math.max(totalSavings, 1)) * 100)) },
            { label: 'Total All-In Outlay', value: fmtCurrency(totalCostWithInterest, currency, 0), barPct: Math.min(100, Math.round((totalCostWithInterest / Math.max(totalSavings, 1)) * 100)) },
            { label: `Est. ${horizonYears.value}-Yr Gross Savings`, value: fmtCurrency(totalSavings, currency, 0), barPct: 100 },
          ],
          assumptions: [
            'Assumes 3%/year electricity rate escalation and 0.5%/year panel degradation.',
            'Actual loan terms, processing fees, and credit eligibility vary by lender; figures are illustrative estimates only.',
          ],
        },
      };
    }

    case 'renewable-energy-calculator': {
      const solarKw = parseNum(values, 'solarKw', 'Solar PV Capacity', { min: 0, max: 50000, allowZero: true });
      if (solarKw.error) return { error: solarKw.error };
      const solarSunHrs = parseNum(values, 'solarSunHrs', 'Peak Sun Hours', { min: 1, max: 12 });
      if (solarSunHrs.error) return { error: solarSunHrs.error };
      const windKw = parseNum(values, 'windKw', 'Wind Turbine Capacity', { min: 0, max: 50000, allowZero: true });
      if (windKw.error) return { error: windKw.error };
      const windCfPct = parseNum(values, 'windCfPct', 'Wind Capacity Factor', { min: 5, max: 60 });
      if (windCfPct.error) return { error: windCfPct.error };
      const gridCo2Factor = parseNum(values, 'gridCo2Factor', 'Grid Carbon Intensity', { min: 0.05, max: 1.5 });
      if (gridCo2Factor.error) return { error: gridCo2Factor.error };

      if (solarKw.value === 0 && windKw.value === 0) {
        return { error: 'Enter a Solar PV or Wind Turbine capacity greater than zero.' };
      }

      const annualSolarKwh = solarKw.value * solarSunHrs.value * 0.8 * 365;
      const annualWindKwh = windKw.value * 8760 * (windCfPct.value / 100);
      const totalAnnualKwh = annualSolarKwh + annualWindKwh;
      const co2TonsAvoided = (totalAnnualKwh * gridCo2Factor.value) / 1000;
      const equivalentTrees = Math.round(co2TonsAvoided * 45);
      const solarShare = totalAnnualKwh > 0 ? (annualSolarKwh / totalAnnualKwh) * 100 : 0;
      const windShare = totalAnnualKwh > 0 ? (annualWindKwh / totalAnnualKwh) * 100 : 0;

      return {
        result: {
          headlineLabel: 'Estimated Combined Renewable Energy Output',
          headlineValue: `${fmtNum(totalAnnualKwh, 0)} kWh / year`,
          headlineSubtext: `Avoids roughly ${fmtNum(co2TonsAvoided, 2)} metric tons of CO₂ per year (~${equivalentTrees.toLocaleString()} mature trees/yr equivalent)`,
          metrics: [
            { label: 'Est. Annual Solar Yield', value: `${fmtNum(annualSolarKwh, 0)} kWh`, sublabel: `${fmtNum(solarShare, 0)}% of total`, highlight: true },
            { label: 'Est. Annual Wind Yield', value: `${fmtNum(annualWindKwh, 0)} kWh`, sublabel: `${fmtNum(windShare, 0)}% of total` },
            { label: 'CO₂ Emissions Offset', value: `${fmtNum(co2TonsAvoided, 2)} t/yr`, sublabel: `at ${gridCo2Factor.value} kg/kWh` },
            { label: 'Est. Daily Average', value: `${fmtNum(totalAnnualKwh / 365, 1)} kWh/d`, sublabel: 'Combined clean power' },
          ],
          breakdownTitle: 'Clean Energy Mix Breakdown (Estimate)',
          breakdownRows: [
            { label: `Solar PV (${solarKw.value} kW @ ${solarSunHrs.value} sun hrs)`, value: `${fmtNum(annualSolarKwh, 0)} kWh/yr (${fmtNum(solarShare, 1)}%)`, barPct: Math.round(solarShare) },
            { label: `Wind (${windKw.value} kW @ ${windCfPct.value}% CF)`, value: `${fmtNum(annualWindKwh, 0)} kWh/yr (${fmtNum(windShare, 1)}%)`, barPct: Math.round(windShare) },
            { label: 'Total Estimated Clean Generation', value: `${fmtNum(totalAnnualKwh, 0)} kWh/yr`, barPct: 100 },
          ],
          assumptions: [
            'Solar output uses an 80% performance ratio; wind output uses your entered capacity factor across 8,760 hours/year.',
            'CO₂ offset uses your entered grid emission factor; actual grid intensity varies by country and season.',
          ],
        },
      };
    }

    case 'solar-vs-wind-comparison-calculator': {
      const currency = values.currency || 'USD';
      const systemKw = parseNum(values, 'systemKw', 'Target Rated Capacity', { min: 1, max: 10000 });
      if (systemKw.error) return { error: systemKw.error };
      const solarSunHrs = parseNum(values, 'solarSunHrs', 'Location Peak Sun Hours', { min: 1, max: 10 });
      if (solarSunHrs.error) return { error: solarSunHrs.error };
      const windCf = parseNum(values, 'windCf', 'Expected Wind Capacity Factor', { min: 5, max: 55 });
      if (windCf.error) return { error: windCf.error };
      const solarCostPerKw = parseNum(values, 'solarCostPerKw', 'Solar Installed Cost per kW', { min: 10 });
      if (solarCostPerKw.error) return { error: solarCostPerKw.error };
      const windCostPerKw = parseNum(values, 'windCostPerKw', 'Wind Installed Cost per kW', { min: 10 });
      if (windCostPerKw.error) return { error: windCostPerKw.error };

      const solarCapex = systemKw.value * solarCostPerKw.value;
      const windCapex = systemKw.value * windCostPerKw.value;
      const solarAnnualKwh = systemKw.value * solarSunHrs.value * 0.8 * 365;
      const windAnnualKwh = systemKw.value * 8760 * (windCf.value / 100);
      const solarCostPerAnnualKwh = solarCapex / Math.max(solarAnnualKwh * 20, 1);
      const windCostPerAnnualKwh = windCapex / Math.max(windAnnualKwh * 20, 1);
      const winner =
        solarCostPerAnnualKwh <= windCostPerAnnualKwh
          ? 'Solar PV (Lower Est. Cost/kWh)'
          : 'Wind Power (Lower Est. Cost/kWh)';

      return {
        result: {
          headlineLabel: 'Estimated Cost-Efficiency Comparison (20-Yr Simple)',
          headlineValue: winner,
          headlineSubtext: `Solar est. ${fmtCurrency(solarCostPerAnnualKwh, currency, 3)}/kWh vs Wind est. ${fmtCurrency(windCostPerAnnualKwh, currency, 3)}/kWh (CAPEX basis)`,
          metrics: [
            { label: 'Solar Annual Yield', value: `${fmtNum(solarAnnualKwh, 0)} kWh`, sublabel: `Cost: ${fmtCurrency(solarCapex, currency, 0)}`, highlight: true },
            { label: 'Wind Annual Yield', value: `${fmtNum(windAnnualKwh, 0)} kWh`, sublabel: `Cost: ${fmtCurrency(windCapex, currency, 0)}` },
            { label: 'Solar 20-Yr Capex/kWh', value: fmtCurrency(solarCostPerAnnualKwh, currency, 3), sublabel: 'Excl. O&M' },
            { label: 'Wind 20-Yr Capex/kWh', value: fmtCurrency(windCostPerAnnualKwh, currency, 3), sublabel: 'Excl. O&M' },
          ],
          breakdownTitle: 'Side-by-Side Output Comparison (Estimate)',
          breakdownRows: [
            { label: 'Solar PV Capacity Factor', value: `${fmtNum((solarAnnualKwh / (systemKw.value * 8760)) * 100, 1)}% (${fmtNum(solarAnnualKwh, 0)} kWh/yr)`, barPct: Math.min(100, Math.round((solarAnnualKwh / Math.max(solarAnnualKwh, windAnnualKwh)) * 100)) },
            { label: 'Wind Turbine Capacity Factor', value: `${fmtNum(windCf.value, 1)}% (${fmtNum(windAnnualKwh, 0)} kWh/yr)`, barPct: Math.min(100, Math.round((windAnnualKwh / Math.max(solarAnnualKwh, windAnnualKwh)) * 100)) },
            { label: 'Solar Upfront Capital Cost', value: fmtCurrency(solarCapex, currency, 0), barPct: Math.min(100, Math.round((solarCapex / Math.max(solarCapex, windCapex)) * 100)) },
            { label: 'Wind Upfront Capital Cost', value: fmtCurrency(windCapex, currency, 0), barPct: Math.min(100, Math.round((windCapex / Math.max(solarCapex, windCapex)) * 100)) },
          ],
          assumptions: [
            'Comparison divides upfront CAPEX by 20 years of flat generation; excludes O&M (wind turbines generally have higher moving-part maintenance than solar panels).',
            'Actual wind turbine feasibility strongly requires a professional on-site wind speed assessment.',
          ],
        },
      };
    }

    default:
      return { error: 'Calculator not found.' };
  }
}
