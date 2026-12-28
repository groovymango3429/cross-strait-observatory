import { useEffect, useRef, useState } from 'react';
import { init, use } from 'echarts/core';
import type { EChartsType } from 'echarts/core';
import type { EChartsOption } from 'echarts';
import { LineChart } from 'echarts/charts';
import { GridComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

use([LineChart, GridComponent, TooltipComponent, CanvasRenderer]);

type Country = { code: string; label: string };

export default function IndicatorChart({
  csvUrl,
  countries,
}: {
  csvUrl: string;
  countries: Country[];
}) {
  const chartRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<EChartsType | null>(null);
  const [country, setCountry] = useState(countries[0]?.code ?? 'TWN');
  const [range, setRange] = useState('all');
  const [status, setStatus] = useState('Loading published observations…');
  const [chartRows, setChartRows] = useState<Array<{ year: string; value: number }>>([]);

  useEffect(() => {
    let active = true;
    let rows: Array<{ year: string; value: number }> = [];
    setChartRows([]);
    setStatus('Loading published observations…');
    const render = () => {
      if (!active || !chartRef.current) return;
      instanceRef.current?.dispose();
      const chart = init(chartRef.current);
      instanceRef.current = chart;
      const selectedCountry = countries.find((item) => item.code === country);
      const option: EChartsOption = {
        animation: false,
        color: ['#2e6a8a'],
        tooltip: { trigger: 'axis', valueFormatter: (value) => `${value ?? '—'}%` },
        grid: { top: 22, right: 20, bottom: 36, left: 56 },
        xAxis: { type: 'category', data: rows.map((row) => row.year), boundaryGap: false, axisLine: { lineStyle: { color: '#b8c5cc' } } },
        yAxis: { type: 'value', name: '%', splitLine: { lineStyle: { color: '#edf1f3' } } },
        series: [{
          name: selectedCountry?.label ?? country,
          type: 'line',
          showSymbol: false,
          connectNulls: false,
          data: rows.map((row) => row.value),
          lineStyle: { width: 2 },
        }],
      };
      chart.setOption(option);
      if (!rows.length) setStatus('No published observations are cached yet. The chart will populate after the data connector succeeds.');
      else setStatus(`${rows.length} annual observations loaded from the source dataset.`);
    };

    fetch(csvUrl)
      .then((response) => {
        if (!response.ok) throw new Error('Dataset unavailable');
        return response.text();
      })
      .then((text) => {
        const [header, ...lines] = text.trim().split(/\r?\n/);
        const columns = header?.split(',') ?? [];
        const countryColumn = columns.indexOf('country');
        const yearColumn = columns.indexOf('year');
        const valueColumn = columns.indexOf('value');
        if (countryColumn < 0 || yearColumn < 0 || valueColumn < 0) throw new Error('Dataset format is invalid');
        const observations = lines.map((line) => line.split(',')).filter((columns) => columns[countryColumn] === country)
          .map((columns) => ({ year: columns[yearColumn], value: Number(columns[valueColumn]) }))
          .filter((row) => row.year && Number.isFinite(row.value))
          .sort((a, b) => Number(a.year) - Number(b.year));
        const latestYear = Math.max(...observations.map((row) => Number(row.year)));
        const firstYear = range === 'all' || !Number.isFinite(latestYear) ? Number.NEGATIVE_INFINITY : latestYear - Number(range) + 1;
        rows = observations.filter((row) => Number(row.year) >= firstYear);
        setChartRows(rows);
        render();
      })
      .catch(() => {
        if (active) {
          setStatus('Dataset is temporarily unavailable. See the source and update notes below.');
          setChartRows([]);
          render();
        }
      });

    const resize = () => instanceRef.current?.resize();
    window.addEventListener('resize', resize);
    return () => {
      active = false;
      window.removeEventListener('resize', resize);
      instanceRef.current?.dispose();
      instanceRef.current = null;
    };
  }, [country, range, csvUrl, countries]);

  return (
    <section className="chart-panel" aria-label="Interactive economic indicator chart">
      <div className="chart-toolbar">
        <div><strong>Annual GDP growth</strong><span>Real annual change · percent</span></div>
        <div className="chart-filters">
          <label>
            Economy
            <select value={country} onChange={(event) => setCountry(event.target.value)}>
              {countries.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}
            </select>
          </label>
          <label>
            Date range
            <select value={range} onChange={(event) => setRange(event.target.value)}>
              <option value="all">All years</option>
              <option value="10">Latest 10 years</option>
              <option value="20">Latest 20 years</option>
            </select>
          </label>
        </div>
      </div>
      <div ref={chartRef} className="chart-canvas" aria-hidden="true" />
      <p className="chart-status" aria-live="polite">{status}</p>
      <table className="sr-only">
        <caption>
          Annual GDP growth in percent for {countries.find((item) => item.code === country)?.label ?? country}
          {range === 'all' ? ', all years' : `, latest ${range} years`}
        </caption>
        <thead><tr><th scope="col">Year</th><th scope="col">GDP growth (percent)</th></tr></thead>
        <tbody>
          {chartRows.map((row) => <tr key={row.year}><th scope="row">{row.year}</th><td>{row.value}</td></tr>)}
        </tbody>
      </table>
      <style>{`
        .chart-panel { background: white; border: 1px solid #d8e0e5; padding: 18px; }
        .chart-toolbar { display: flex; justify-content: space-between; gap: 16px; align-items: center; }
        .chart-toolbar strong, .chart-toolbar span { display: block; }
        .chart-toolbar span { color: #647384; font-size: .82rem; }
        .chart-toolbar label { display: grid; gap: 3px; color: #647384; font-size: .75rem; font-weight: 700; }
        .chart-toolbar select { padding: 6px 8px; border: 1px solid #c9d4db; border-radius: 2px; color: #172534; background: white; }
        .chart-filters { display: flex; gap: 10px; }
        .chart-canvas { width: 100%; height: 310px; }
        .chart-status { margin: 0; color: #647384; font-size: .78rem; }
        .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
        @media (max-width: 560px) { .chart-toolbar { align-items: flex-start; flex-direction: column; } .chart-filters { flex-wrap: wrap; } .chart-canvas { height: 260px; } }
      `}</style>
    </section>
  );
}
