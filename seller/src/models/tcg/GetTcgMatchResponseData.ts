import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgMatchResponseDataMine,
  GetTcgMatchResponseDataMineFromJSON,
  GetTcgMatchResponseDataMineFromJSONTyped,
  GetTcgMatchResponseDataMineToJSON,
} from './GetTcgMatchResponseDataMine.ts';
import {
  GetTcgMatchResponseDataOpen,
  GetTcgMatchResponseDataOpenFromJSON,
  GetTcgMatchResponseDataOpenFromJSONTyped,
  GetTcgMatchResponseDataOpenToJSON,
} from './GetTcgMatchResponseDataOpen.ts';

export interface GetTcgMatchResponseData {
  mine: Array<GetTcgMatchResponseDataMine>;
  open: Array<GetTcgMatchResponseDataOpen>;
}

export function GetTcgMatchResponseDataFromJSON(json: any): GetTcgMatchResponseData {
  return GetTcgMatchResponseDataFromJSONTyped(json, false);
}

export function GetTcgMatchResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgMatchResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mine': ((json['mine'] as Array<any>).map(GetTcgMatchResponseDataMineFromJSON)),
    'open': ((json['open'] as Array<any>).map(GetTcgMatchResponseDataOpenFromJSON)),
  };
}

export function GetTcgMatchResponseDataToJSON(value?: GetTcgMatchResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mine': ((value.mine as Array<any>).map(GetTcgMatchResponseDataMineToJSON)),
    'open': ((value.open as Array<any>).map(GetTcgMatchResponseDataOpenToJSON)),
  };
}

