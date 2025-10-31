import React, { useState } from 'react';

interface ChartEditorProps {
  title: string;
  chartType: 'bar' | 'line' | 'area' | 'pie' | 'scatter';
  xAxisField: string;
  yAxisFields: string[];
  colorPalette: string;
  showXAxis: boolean;
  showYAxis: boolean;
  showLegend: boolean;
  onUpdate: (config: any) => void;
}

const colorPalettes = [
  '#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de',
  '#3ba272', '#fc8452', '#9a60b4', '#ea7ccc', '#ff0000'
];

const ChartEditor: React.FC<ChartEditorProps> = ({
  title,
  chartType,
  xAxisField,
  yAxisFields,
  colorPalette,
  showXAxis,
  showYAxis,
  showLegend,
  onUpdate,
}) => {
  const [newYField, setNewYField] = useState('');

  const addYField = () => {
    if (newYField && !yAxisFields.includes(newYField)) {
      onUpdate({ yAxisFields: [...yAxisFields, newYField] });
      setNewYField('');
    }
  };

  const removeYField = (field: string) => {
    onUpdate({ yAxisFields: yAxisFields.filter(f => f !== field) });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h2 className="text-lg font-semibold mb-4">Chart Editor</h2>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => onUpdate({ title: e.target.value })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Chart Type</label>
        <select
          value={chartType}
          onChange={(e) => onUpdate({ chartType: e.target.value })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        >
          <option value="bar">Bar</option>
          <option value="line">Line</option>
          <option value="area">Area</option>
          <option value="pie">Pie</option>
          <option value="scatter">Scatter</option>
        </select>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">X-Axis Field</label>
        <input
          type="text"
          value={xAxisField}
          onChange={(e) => onUpdate({ xAxisField: e.target.value })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Y-Axis Fields</label>
        <div className="flex flex-wrap gap-2 mt-2">
          {yAxisFields.map(field => (
            <div key={field} className="bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700">
              {field}
              <button onClick={() => removeYField(field)} className="ml-2 text-red-500">x</button>
            </div>
          ))}
        </div>
        <div className="flex mt-2">
          <input
            type="text"
            value={newYField}
            onChange={(e) => setNewYField(e.target.value)}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="Add a new field"
          />
          <button onClick={addYField} className="ml-2 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Add
          </button>
        </div>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Color Palette</label>
        <div className="flex flex-wrap gap-2 mt-2">
          {colorPalettes.map(color => (
            <div
              key={color}
              onClick={() => onUpdate({ colorPalette: color })}
              className="w-8 h-8 rounded-full cursor-pointer"
              style={{ backgroundColor: color, border: colorPalette === color ? '2px solid black' : 'none' }}
            />
          ))}
        </div>
        <input
          type="text"
          value={colorPalette}
          onChange={(e) => onUpdate({ colorPalette: e.target.value })}
          className="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          placeholder="Or enter a hex color"
        />
      </div>
      <div className="flex items-center mb-4">
        <input
          type="checkbox"
          checked={showXAxis}
          onChange={(e) => onUpdate({ showXAxis: e.target.checked })}
          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
        />
        <label className="ml-2 block text-sm text-gray-900">Show X-Axis</label>
      </div>
      <div className="flex items-center mb-4">
        <input
          type="checkbox"
          checked={showYAxis}
          onChange={(e) => onUpdate({ showYAxis: e.target.checked })}
          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
        />
        <label className="ml-2 block text-sm text-gray-900">Show Y-Axis</label>
      </div>
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={showLegend}
          onChange={(e) => onUpdate({ showLegend: e.target.checked })}
          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
        />
        <label className="ml-2 block text-sm text-gray-900">Show Legend</label>
      </div>
    </div>
  );
};

export default ChartEditor;
