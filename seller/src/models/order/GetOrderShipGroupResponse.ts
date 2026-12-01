import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderShipGroupsItem,
  ListOrderShipGroupsItemFromJSON,
  ListOrderShipGroupsItemFromJSONTyped,
  ListOrderShipGroupsItemToJSON,
} from './ListOrderShipGroupsItem.ts';

export interface GetOrderShipGroupResponse {
  data: ListOrderShipGroupsItem;
}

export function GetOrderShipGroupResponseFromJSON(json: any): GetOrderShipGroupResponse {
  return GetOrderShipGroupResponseFromJSONTyped(json, false);
}

export function GetOrderShipGroupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderShipGroupResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListOrderShipGroupsItemFromJSON(json['data']),
  };
}

export function GetOrderShipGroupResponseToJSON(value?: GetOrderShipGroupResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListOrderShipGroupsItemToJSON(value.data),
  };
}

