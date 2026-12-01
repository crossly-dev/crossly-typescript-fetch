import { exists, mapValues } from '../../runtime.ts';
export interface ContractName {
  contract: string;
  name?: string | null;
}

export function ContractNameFromJSON(json: any): ContractName {
  return ContractNameFromJSONTyped(json, false);
}

export function ContractNameFromJSONTyped(json: any, ignoreDiscriminator: boolean): ContractName {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contract': json['contract'],
    'name': !exists(json, 'name') ? undefined : json['name'],
  };
}

export function ContractNameToJSON(value?: ContractName | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contract': value.contract,
    'name': value.name,
  };
}

