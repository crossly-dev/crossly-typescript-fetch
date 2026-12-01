import { exists, mapValues } from '../../runtime.ts';
export interface CreateAnalyticExperimentRequestApplyPrice {
  newPriceCents: number;
}

export function CreateAnalyticExperimentRequestApplyPriceFromJSON(json: any): CreateAnalyticExperimentRequestApplyPrice {
  return CreateAnalyticExperimentRequestApplyPriceFromJSONTyped(json, false);
}

export function CreateAnalyticExperimentRequestApplyPriceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAnalyticExperimentRequestApplyPrice {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'newPriceCents': json['newPriceCents'],
  };
}

export function CreateAnalyticExperimentRequestApplyPriceToJSON(value?: CreateAnalyticExperimentRequestApplyPrice | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'newPriceCents': value.newPriceCents,
  };
}

