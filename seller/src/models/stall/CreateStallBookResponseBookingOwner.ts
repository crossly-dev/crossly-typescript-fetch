import { exists, mapValues } from '../../runtime.ts';
export interface CreateStallBookResponseBookingOwner {
  kind: string;
  isCrossly: boolean;
}

export function CreateStallBookResponseBookingOwnerFromJSON(json: any): CreateStallBookResponseBookingOwner {
  return CreateStallBookResponseBookingOwnerFromJSONTyped(json, false);
}

export function CreateStallBookResponseBookingOwnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStallBookResponseBookingOwner {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'isCrossly': json['isCrossly'],
  };
}

export function CreateStallBookResponseBookingOwnerToJSON(value?: CreateStallBookResponseBookingOwner | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'isCrossly': value.isCrossly,
  };
}

