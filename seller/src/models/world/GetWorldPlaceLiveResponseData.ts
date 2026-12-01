import { exists } from '../../runtime.ts';
import { GetMainStageResponseStreamLot, GetMainStageResponseStreamLotFromJSON, GetMainStageResponseStreamLotToJSON } from '../main/GetMainStageResponseStreamLot.ts';
import { GetWorldPlaceLiveResponseDataStream, GetWorldPlaceLiveResponseDataStreamFromJSON, GetWorldPlaceLiveResponseDataStreamToJSON } from './GetWorldPlaceLiveResponseDataStream.ts';
export interface GetWorldPlaceLiveResponseData {
	stream?: GetWorldPlaceLiveResponseDataStream | null;
	lot?: GetMainStageResponseStreamLot | null;
}
export function GetWorldPlaceLiveResponseDataFromJSON(json: any): GetWorldPlaceLiveResponseData {
	return GetWorldPlaceLiveResponseDataFromJSONTyped(json, false);
}
export function GetWorldPlaceLiveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceLiveResponseData {
	if (json == null) return json;
	return {
		'stream': !exists(json, 'stream') ? undefined : GetWorldPlaceLiveResponseDataStreamFromJSON(json['stream']),
		'lot': !exists(json, 'lot') ? undefined : GetMainStageResponseStreamLotFromJSON(json['lot']),
	};
}
export function GetWorldPlaceLiveResponseDataToJSON(value?: GetWorldPlaceLiveResponseData | null): any {
	if (value == null) return value;
	return {
		'stream': GetWorldPlaceLiveResponseDataStreamToJSON(value.stream),
		'lot': GetMainStageResponseStreamLotToJSON(value.lot),
	};
}
