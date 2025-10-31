import React from 'react';
import ReactECharts from 'echarts-for-react';

interface ChartProps {
  title: string;
  chartType: 'bar' | 'line' | 'area' | 'pie' | 'scatter';
  data: any[];
  xAxisField: string;
  yAxisFields: string[];
  colorPalette?: string;
  showXAxis?: boolean;
  showYAxis?: boolean;
  showLegend?: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

const Chart: React.FC<ChartProps> = ({
  title,
  chartType,
  data,
  xAxisField,
  yAxisFields,
  colorPalette,
  showXAxis = true,
  showYAxis = true,
  showLegend = true,
  onEdit,
  onDelete,
}) => {
  const option = {
    title: {
      text: title,
      show: false,
    },
    tooltip: {
      trigger: 'axis',
    },
    legend: {
      show: showLegend,
      data: yAxisFields,
    },
    xAxis: {
      show: showXAxis,
      type: 'category',
      data: data.map(item => item[xAxisField]),
    },
    yAxis: {
      show: showYAxis,
      type: 'value',
    },
    series: yAxisFields.map(field => ({
      name: field,
      type: chartType === 'area' ? 'line' : chartType,
      areaStyle: chartType === 'area' ? {} : undefined,
      data: data.map(item => item[field]),
    })),
    color: colorPalette ? [colorPalette] : undefined,
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <div>
          <button onClick={onEdit} className="text-gray-500 hover:text-gray-700 mr-2">Edit</button>
          <button onClick={onDelete} className="text-red-500 hover:text-red-700">Delete</button>
        </div>
      </div>
      <ReactECharts option={option} />
    </div>
  );
};

export default Chart;
