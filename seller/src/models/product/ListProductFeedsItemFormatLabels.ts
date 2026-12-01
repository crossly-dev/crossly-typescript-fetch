import { exists, mapValues } from '../../runtime.ts';
export interface ListProductFeedsItemFormatLabels {
  json?: string | null;
  csv?: string | null;
  xml?: string | null;
  tsv?: string | null;
  atom?: string | null;
}

export function ListProductFeedsItemFormatLabelsFromJSON(json: any): ListProductFeedsItemFormatLabels {
  return ListProductFeedsItemFormatLabelsFromJSONTyped(json, false);
}

export function ListProductFeedsItemFormatLabelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemFormatLabels {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'json': !exists(json, 'json') ? undefined : json['json'],
    'csv': !exists(json, 'csv') ? undefined : json['csv'],
    'xml': !exists(json, 'xml') ? undefined : json['xml'],
    'tsv': !exists(json, 'tsv') ? undefined : json['tsv'],
    'atom': !exists(json, 'atom') ? undefined : json['atom'],
  };
}

export function ListProductFeedsItemFormatLabelsToJSON(value?: ListProductFeedsItemFormatLabels | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'json': value.json,
    'csv': value.csv,
    'xml': value.xml,
    'tsv': value.tsv,
    'atom': value.atom,
  };
}

