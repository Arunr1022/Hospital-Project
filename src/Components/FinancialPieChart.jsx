import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

function FinancialPieChart() {
  const FinanceData = [
    { name: 'Equipment', value: 150000 },
    { name: 'Maintenance', value: 100000 },
    { name: 'Utilities', value: 75000 },
    { name: 'Other Expenses', value: 50000 }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  return (
    <div className="financialChart">
      <h5>Financial Overview</h5>
      <PieChart width={600} height={400}>
        <Pie
          data={FinanceData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={90}
          label
        >
          {FinanceData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default FinancialPieChart;
