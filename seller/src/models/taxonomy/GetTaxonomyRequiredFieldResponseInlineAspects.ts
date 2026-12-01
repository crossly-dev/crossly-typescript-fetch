import { exists, mapValues } from '../../runtime.ts';
export interface GetTaxonomyRequiredFieldResponseInlineAspects {
  selectionOnly: boolean;
}

export function GetTaxonomyRequiredFieldResponseInlineAspectsFromJSON(json: any): GetTaxonomyRequiredFieldResponseInlineAspects {
  return GetTaxonomyRequiredFieldResponseInlineAspectsFromJSONTyped(json, false);
}

export function GetTaxonomyRequiredFieldResponseInlineAspectsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxonomyRequiredFieldResponseInlineAspects {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'selectionOnly': json['selectionOnly'],
  };
}

export function GetTaxonomyRequiredFieldResponseInlineAspectsToJSON(value?: GetTaxonomyRequiredFieldResponseInlineAspects | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'selectionOnly': value.selectionOnly,
  };
}

