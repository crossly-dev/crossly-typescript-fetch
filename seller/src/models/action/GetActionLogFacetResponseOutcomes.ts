import { exists, mapValues } from '../../runtime.ts';
export interface GetActionLogFacetResponseOutcomes {
  value: string;
  count: number;
}

export function GetActionLogFacetResponseOutcomesFromJSON(json: any): GetActionLogFacetResponseOutcomes {
  return GetActionLogFacetResponseOutcomesFromJSONTyped(json, false);
}

export function GetActionLogFacetResponseOutcomesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetActionLogFacetResponseOutcomes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': json['value'],
    'count': json['count'],
  };
}

export function GetActionLogFacetResponseOutcomesToJSON(value?: GetActionLogFacetResponseOutcomes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'count': value.count,
  };
}

