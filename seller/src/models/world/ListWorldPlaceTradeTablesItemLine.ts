import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldPlaceTradeTablesItemLine {
  waiting: number;
  yourPlace?: number | null;
  priority: boolean;
}

export function ListWorldPlaceTradeTablesItemLineFromJSON(json: any): ListWorldPlaceTradeTablesItemLine {
  return ListWorldPlaceTradeTablesItemLineFromJSONTyped(json, false);
}

export function ListWorldPlaceTradeTablesItemLineFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceTradeTablesItemLine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'waiting': json['waiting'],
    'yourPlace': !exists(json, 'yourPlace') ? undefined : json['yourPlace'],
    'priority': json['priority'],
  };
}

export function ListWorldPlaceTradeTablesItemLineToJSON(value?: ListWorldPlaceTradeTablesItemLine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'waiting': value.waiting,
    'yourPlace': value.yourPlace,
    'priority': value.priority,
  };
}

