import { exists, mapValues } from '../../runtime.ts';
/**
 * Trait offers: which trait.
 */
export interface ListWeb3ListingsItemTrait {
  traitType: string;
  value: string;
}

export function ListWeb3ListingsItemTraitFromJSON(json: any): ListWeb3ListingsItemTrait {
  return ListWeb3ListingsItemTraitFromJSONTyped(json, false);
}

export function ListWeb3ListingsItemTraitFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3ListingsItemTrait {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'traitType': json['traitType'],
    'value': json['value'],
  };
}

export function ListWeb3ListingsItemTraitToJSON(value?: ListWeb3ListingsItemTrait | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'traitType': value.traitType,
    'value': value.value,
  };
}

