import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldRoomHolderGateResponseGate {
  chain: string;
  contract: string;
  name?: string | null;
}

export function UpdateWorldRoomHolderGateResponseGateFromJSON(json: any): UpdateWorldRoomHolderGateResponseGate {
  return UpdateWorldRoomHolderGateResponseGateFromJSONTyped(json, false);
}

export function UpdateWorldRoomHolderGateResponseGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldRoomHolderGateResponseGate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'name': !exists(json, 'name') ? undefined : json['name'],
  };
}

export function UpdateWorldRoomHolderGateResponseGateToJSON(value?: UpdateWorldRoomHolderGateResponseGate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'name': value.name,
  };
}

