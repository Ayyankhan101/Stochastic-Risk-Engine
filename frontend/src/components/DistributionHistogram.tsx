import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell
} from 'recharts';

interface BinData {
  bin: number;
  count: number;
}

interface DistributionHistogramProps {
  data: BinData[];
  var95: number;
}

export default function DistributionHistogram({ data, var95 }: DistributionHistogramProps) {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-200">Return Distribution</h3>
        <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-slate-500">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded bg-orange-500" />
            <span>95% VaR Threshold</span>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis 
              dataKey="bin" 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              tickFormatter={(value) => `$${value.toFixed(0)}`}
              label={{ value: 'Final Price ($)', position: 'insideBottom', offset: -5, fontSize: 10, fill: '#64748b' }}
            />
            <YAxis 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              label={{ value: 'Frequency', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 10, fill: '#64748b' } }}
            />
            <Tooltip
              contentStyle={{ 
                backgroundColor: '#0f172a', 
                border: '1px solid #1e293b', 
                borderRadius: '8px',
                fontSize: '12px',
                color: '#f8fafc'
              }}
              itemStyle={{ color: '#f8fafc' }}
              labelFormatter={(value) => `Price: $${value.toFixed(2)}`}
            />
            <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.bin <= var95 ? '#f97316' : '#3b82f6'} 
                  fillOpacity={entry.bin <= var95 ? 0.8 : 0.6}
                />
              ))}
            </Bar>
            <ReferenceLine 
              x={var95} 
              stroke="#f97316" 
              strokeWidth={2} 
              strokeDasharray="3 3"
              label={{ 
                value: '95% VaR', 
                position: 'top', 
                fill: '#f97316', 
                fontSize: 10, 
                fontWeight: 'bold' 
              }} 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
