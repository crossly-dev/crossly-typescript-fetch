import { exists, mapValues } from '../../runtime.ts';
import {
  GetTaxonomyRequiredFieldResponseInlineAspects,
  GetTaxonomyRequiredFieldResponseInlineAspectsFromJSON,
  GetTaxonomyRequiredFieldResponseInlineAspectsFromJSONTyped,
  GetTaxonomyRequiredFieldResponseInlineAspectsToJSON,
} from './GetTaxonomyRequiredFieldResponseInlineAspects.ts';
import {
  GetTaxonomyRequiredFieldResponseRequiredFields,
  GetTaxonomyRequiredFieldResponseRequiredFieldsFromJSON,
  GetTaxonomyRequiredFieldResponseRequiredFieldsFromJSONTyped,
  GetTaxonomyRequiredFieldResponseRequiredFieldsToJSON,
} from './GetTaxonomyRequiredFieldResponseRequiredFields.ts';

export interface GetTaxonomyRequiredFieldResponse {
  platform: GetTaxonomyRequiredFieldResponsePlatformEnum;
  requiredFields: Array<GetTaxonomyRequiredFieldResponseRequiredFields>;
  inlineAspects: Array<GetTaxonomyRequiredFieldResponseInlineAspects>;
}

export enum GetTaxonomyRequiredFieldResponsePlatformEnum {
  Ebay = 'ebay',
  Etsy = 'etsy',
  Poshmark = 'poshmark',
  Mercari = 'mercari',
  Facebook = 'facebook',
  Depop = 'depop',
  Grailed = 'grailed',
  Vinted = 'vinted',
  Whatnot = 'whatnot',
  Vestiaire = 'vestiaire',
  Offerup = 'offerup',
  Curtsy = 'curtsy'
}

export function GetTaxonomyRequiredFieldResponseFromJSON(json: any): GetTaxonomyRequiredFieldResponse {
  return GetTaxonomyRequiredFieldResponseFromJSONTyped(json, false);
}

export function GetTaxonomyRequiredFieldResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxonomyRequiredFieldResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'requiredFields': ((json['requiredFields'] as Array<any>).map(GetTaxonomyRequiredFieldResponseRequiredFieldsFromJSON)),
    'inlineAspects': ((json['inlineAspects'] as Array<any>).map(GetTaxonomyRequiredFieldResponseInlineAspectsFromJSON)),
  };
}

export function GetTaxonomyRequiredFieldResponseToJSON(value?: GetTaxonomyRequiredFieldResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'requiredFields': ((value.requiredFields as Array<any>).map(GetTaxonomyRequiredFieldResponseRequiredFieldsToJSON)),
    'inlineAspects': ((value.inlineAspects as Array<any>).map(GetTaxonomyRequiredFieldResponseInlineAspectsToJSON)),
  };
}

