import { exists, mapValues } from '../../runtime.ts';
export interface ListStallMineItemQuoteLines {
  label: string;
  cents: number;
}

export function ListStallMineItemQuoteLinesFromJSON(json: any): ListStallMineItemQuoteLines {
  return ListStallMineItemQuoteLinesFromJSONTyped(json, false);
}

export function ListStallMineItemQuoteLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStallMineItemQuoteLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'cents': json['cents'],
  };
}

export function ListStallMineItemQuoteLinesToJSON(value?: ListStallMineItemQuoteLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'cents': value.cents,
  };
}

