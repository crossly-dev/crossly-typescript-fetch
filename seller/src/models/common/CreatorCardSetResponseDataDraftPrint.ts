import { exists, mapValues } from '../../runtime.ts';
/**
 * The print run this set aims for once its NFT sales can pay for it (production cost model).
 */
export interface CreatorCardSetResponseDataDraftPrint {
  edition: number;
  materialTier: CreatorCardSetResponseDataDraftPrintMaterialTierEnum;
  complexity: CreatorCardSetResponseDataDraftPrintComplexityEnum;
}

export enum CreatorCardSetResponseDataDraftPrintMaterialTierEnum {
  Standard = 'standard',
  Premium = 'premium',
  Luxury = 'luxury'
}/**
*/
export enum CreatorCardSetResponseDataDraftPrintComplexityEnum {
  Simple = 'simple',
  Moderate = 'moderate',
  Complex = 'complex'
}

export function CreatorCardSetResponseDataDraftPrintFromJSON(json: any): CreatorCardSetResponseDataDraftPrint {
  return CreatorCardSetResponseDataDraftPrintFromJSONTyped(json, false);
}

export function CreatorCardSetResponseDataDraftPrintFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponseDataDraftPrint {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'edition': json['edition'],
    'materialTier': json['materialTier'],
    'complexity': json['complexity'],
  };
}

export function CreatorCardSetResponseDataDraftPrintToJSON(value?: CreatorCardSetResponseDataDraftPrint | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'edition': value.edition,
    'materialTier': value.materialTier,
    'complexity': value.complexity,
  };
}

