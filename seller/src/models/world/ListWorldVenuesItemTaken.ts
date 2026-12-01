import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldVenuesItemTaken {
  startsOn: string;
  endsOn: string;
}

export function ListWorldVenuesItemTakenFromJSON(json: any): ListWorldVenuesItemTaken {
  return ListWorldVenuesItemTakenFromJSONTyped(json, false);
}

export function ListWorldVenuesItemTakenFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldVenuesItemTaken {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'startsOn': json['startsOn'],
    'endsOn': json['endsOn'],
  };
}

export function ListWorldVenuesItemTakenToJSON(value?: ListWorldVenuesItemTaken | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'startsOn': value.startsOn,
    'endsOn': value.endsOn,
  };
}

