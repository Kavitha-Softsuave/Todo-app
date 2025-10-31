import React, { useState } from 'react';
import Chart from './Chart';
import ChartEditor from './ChartEditor';
import { DndContext, closestCenter } from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const sampleData = [
  { month: 'Jan', sales: 150, profit: 50 },
  { month: 'Feb', sales: 200, profit: 80 },
  { month: 'Mar', sales: 220, profit: 100 },
  { month: 'Apr', sales: 240, profit: 110 },
  { month: 'May', sales: 260, profit: 120 },
  { month: 'Jun', sales: 280, profit: 130 },
];

const SortableItem = ({ id, children }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
};

const Dashboard: React.FC = () => {
  const [charts, setCharts] = useState([
    {
      id: 1,
      title: 'Sales and Profit',
      chartType: 'bar' as 'bar' | 'line' | 'area' | 'pie' | 'scatter',
      xAxisField: 'month',
      yAxisFields: ['sales', 'profit'],
      colorPalette: '#5470c6',
      showXAxis: true,
      showYAxis: true,
      showLegend: true,
    },
    {
      id: 2,
      title: 'Sales Trend',
      chartType: 'line' as 'bar' | 'line' | 'area' | 'pie' | 'scatter',
      xAxisField: 'month',
      yAxisFields: ['sales'],
      colorPalette: '#91cc75',
      showXAxis: true,
      showYAxis: true,
      showLegend: true,
    },
  ]);

  const [editingChartId, setEditingChartId] = useState<number | null>(null);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setCharts((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleUpdate = (newConfig: any) => {
    setCharts((prevCharts) =>
      prevCharts.map((chart) =>
        chart.id === editingChartId ? { ...chart, ...newConfig } : chart
      )
    );
  };

  const addChart = () => {
    const newChart = {
      id: Date.now(),
      title: 'New Chart',
      chartType: 'bar' as 'bar' | 'line' | 'area' | 'pie' | 'scatter',
      xAxisField: 'month',
      yAxisFields: ['sales'],
      colorPalette: '#fac858',
      showXAxis: true,
      showYAxis: true,
      showLegend: true,
    };
    setCharts([...charts, newChart]);
  };

  const deleteChart = (id: number) => {
    setCharts(charts.filter(chart => chart.id !== id));
    if (editingChartId === id) {
      setEditingChartId(null);
    }
  };

  const editingChart = charts.find((chart) => chart.id === editingChartId);

  return (
    <div>
      <button onClick={addChart} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-8">
        Add Chart
      </button>
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <SortableContext items={charts.map(c => c.id)} strategy={verticalListSortingStrategy}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {charts.map((chart) => (
                  <SortableItem key={chart.id} id={chart.id}>
                    <Chart
                      {...chart}
                      data={sampleData}
                      onEdit={() => setEditingChartId(chart.id)}
                      onDelete={() => deleteChart(chart.id)}
                    />
                  </SortableItem>
                ))}
              </div>
            </SortableContext>
          </div>
          <div>
            {editingChart && (
              <ChartEditor
                {...editingChart}
                onUpdate={handleUpdate}
              />
            )}
          </div>
        </div>
      </DndContext>
    </div>
  );
};

export default Dashboard;
