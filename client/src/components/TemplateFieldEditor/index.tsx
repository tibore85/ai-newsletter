import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select } from '../ui/select';
import type { TemplateField } from '../../../../shared/types';

interface TemplateFieldEditorProps {
  fields: TemplateField[];
  values: Record<string, any>;
  onChange: (fieldId: string, value: any) => void;
}

export function TemplateFieldEditor({ fields, values, onChange }: TemplateFieldEditorProps) {
  const renderField = (field: TemplateField) => {
    const value = values[field.id] || field.defaultValue || '';

    switch (field.type) {
      case 'text':
      case 'url':
        return (
          <Input
            id={field.id}
            type={field.type === 'url' ? 'url' : 'text'}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => onChange(field.id, e.target.value)}
          />
        );

      case 'textarea':
        return (
          <Textarea
            id={field.id}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => onChange(field.id, e.target.value)}
            rows={3}
          />
        );

      case 'color':
        return (
          <div className="flex gap-2">
            <Input
              type="color"
              value={value}
              onChange={(e) => onChange(field.id, e.target.value)}
              className="w-16 h-10 p-1"
            />
            <Input
              type="text"
              value={value}
              onChange={(e) => onChange(field.id, e.target.value)}
              className="flex-1"
              placeholder="#000000"
            />
          </div>
        );

      case 'select':
        return (
          <Select
            id={field.id}
            value={value}
            onChange={(e) => onChange(field.id, e.target.value)}
          >
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        );

      case 'image':
        return (
          <Input
            id={field.id}
            type="url"
            placeholder={field.placeholder || 'https://example.com/image.jpg'}
            value={value}
            onChange={(e) => onChange(field.id, e.target.value)}
          />
        );

      default:
        return (
          <Input
            id={field.id}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => onChange(field.id, e.target.value)}
          />
        );
    }
  };

  return (
    <div className="space-y-4">
      {fields.map((field) => (
        <div key={field.id} className="space-y-2">
          <Label htmlFor={field.id}>{field.label}</Label>
          {renderField(field)}
        </div>
      ))}
    </div>
  );
}
