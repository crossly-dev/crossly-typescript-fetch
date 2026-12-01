import { exists, mapValues } from '../../runtime.ts';
import {
  GetMainStageResponseStreamLot,
  GetMainStageResponseStreamLotFromJSON,
  GetMainStageResponseStreamLotFromJSONTyped,
  GetMainStageResponseStreamLotToJSON,
} from '../main/GetMainStageResponseStreamLot.ts';
import {
  GetWorldPlaceLiveResponseDataStream,
  GetWorldPlaceLiveResponseDataStreamFromJSON,
  GetWorldPlaceLiveResponseDataStreamFromJSONTyped,
  GetWorldPlaceLiveResponseDataStreamToJSON,
} from './GetWorldPlaceLiveResponseDataStream.ts';

export interface GetWorldPlaceLiveResponseData {
  stream?: GetWorldPlaceLiveResponseDataStream | null;
  lot?: GetMainStageResponseStreamLot | null;
}

export function GetWorldPlaceLiveResponseDataFromJSON(json: any): GetWorldPlaceLiveResponseData {
  return GetWorldPlaceLiveResponseDataFromJSONTyped(json, false);
}

export function GetWorldPlaceLiveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceLiveResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stream': !exists(json, 'stream') ? undefined : GetWorldPlaceLiveResponseDataStreamFromJSON(json['stream']),
    'lot': !exists(json, 'lot') ? undefined : GetMainStageResponseStreamLotFromJSON(json['lot']),
  };
}

export function GetWorldPlaceLiveResponseDataToJSON(value?: GetWorldPlaceLiveResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stream': GetWorldPlaceLiveResponseDataStreamToJSON(value.stream),
    'lot': GetMainStageResponseStreamLotToJSON(value.lot),
  };
}

