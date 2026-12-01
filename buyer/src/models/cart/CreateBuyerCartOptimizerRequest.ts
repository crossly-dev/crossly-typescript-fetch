import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCartOptimizerRequest {
  text: string;
  fewestPackages?: boolean;
}

export function CreateBuyerCartOptimizerRequestFromJSON(json: any): CreateBuyerCartOptimizerRequest {
  return CreateBuyerCartOptimizerRequestFromJSONTyped(json, false);
}

export function CreateBuyerCartOptimizerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartOptimizerRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'text': json['text'],
    'fewestPackages': !exists(json, 'fewestPackages') ? undefined : json['fewestPackages'],
  };
}

export function CreateBuyerCartOptimizerRequestToJSON(value?: CreateBuyerCartOptimizerRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'text': value.text,
    'fewestPackages': value.fewestPackages,
  };
}

