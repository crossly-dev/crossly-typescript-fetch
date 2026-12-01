import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWeb3HolderPerkResponse {
  id: string;
  chain: string;
  contract: string;
  collectionName?: string | null;
  percentOffBps: number;
  active: boolean;
}

export function UpdateWeb3HolderPerkResponseFromJSON(json: any): UpdateWeb3HolderPerkResponse {
  return UpdateWeb3HolderPerkResponseFromJSONTyped(json, false);
}

export function UpdateWeb3HolderPerkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWeb3HolderPerkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'chain': json['chain'],
    'contract': json['contract'],
    'collectionName': !exists(json, 'collectionName') ? undefined : json['collectionName'],
    'percentOffBps': json['percentOffBps'],
    'active': json['active'],
  };
}

export function UpdateWeb3HolderPerkResponseToJSON(value?: UpdateWeb3HolderPerkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'chain': value.chain,
    'contract': value.contract,
    'collectionName': value.collectionName,
    'percentOffBps': value.percentOffBps,
    'active': value.active,
  };
}

