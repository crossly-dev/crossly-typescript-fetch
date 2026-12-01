import { exists } from '../../runtime.ts';
import { GetVaultMarketOptionAnalyticResponseExpiries, GetVaultMarketOptionAnalyticResponseExpiriesFromJSON, GetVaultMarketOptionAnalyticResponseExpiriesToJSON } from './GetVaultMarketOptionAnalyticResponseExpiries.ts';
import { GetVaultMarketOptionAnalyticResponseHistoricalVol, GetVaultMarketOptionAnalyticResponseHistoricalVolFromJSON, GetVaultMarketOptionAnalyticResponseHistoricalVolToJSON } from './GetVaultMarketOptionAnalyticResponseHistoricalVol.ts';
import { GetVaultMarketOptionAnalyticResponseIv, GetVaultMarketOptionAnalyticResponseIvFromJSON, GetVaultMarketOptionAnalyticResponseIvToJSON } from './GetVaultMarketOptionAnalyticResponseIv.ts';
import { GetVaultMarketOptionAnalyticResponsePutCall, GetVaultMarketOptionAnalyticResponsePutCallFromJSON, GetVaultMarketOptionAnalyticResponsePutCallToJSON } from './GetVaultMarketOptionAnalyticResponsePutCall.ts';
import { GetVaultMarketOptionAnalyticResponseSmile, GetVaultMarketOptionAnalyticResponseSmileFromJSON, GetVaultMarketOptionAnalyticResponseSmileToJSON } from './GetVaultMarketOptionAnalyticResponseSmile.ts';
import { GetVaultMarketOptionAnalyticResponseSurface, GetVaultMarketOptionAnalyticResponseSurfaceFromJSON, GetVaultMarketOptionAnalyticResponseSurfaceToJSON } from './GetVaultMarketOptionAnalyticResponseSurface.ts';
import { GetVaultMarketOptionAnalyticResponseUnderlying, GetVaultMarketOptionAnalyticResponseUnderlyingFromJSON, GetVaultMarketOptionAnalyticResponseUnderlyingToJSON } from './GetVaultMarketOptionAnalyticResponseUnderlying.ts';
export interface GetVaultMarketOptionAnalyticResponse {
	underlying: GetVaultMarketOptionAnalyticResponseUnderlying;
	rate: number;
	refVol?: number | null;
	iv: GetVaultMarketOptionAnalyticResponseIv;
	historicalVol: GetVaultMarketOptionAnalyticResponseHistoricalVol;
	putCall: GetVaultMarketOptionAnalyticResponsePutCall;
	expiries: Array<GetVaultMarketOptionAnalyticResponseExpiries>;
	smile?: GetVaultMarketOptionAnalyticResponseSmile | null;
	surface?: GetVaultMarketOptionAnalyticResponseSurface | null;
	label: string;
	quality: string;
	derived: boolean;
}
export function GetVaultMarketOptionAnalyticResponseFromJSON(json: any): GetVaultMarketOptionAnalyticResponse {
	return GetVaultMarketOptionAnalyticResponseFromJSONTyped(json, false);
}
export function GetVaultMarketOptionAnalyticResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponse {
	if (json == null) return json;
	return {
		'underlying': GetVaultMarketOptionAnalyticResponseUnderlyingFromJSON(json['underlying']),
		'rate': json['rate'],
		'refVol': json['refVol'] ?? undefined,
		'iv': GetVaultMarketOptionAnalyticResponseIvFromJSON(json['iv']),
		'historicalVol': GetVaultMarketOptionAnalyticResponseHistoricalVolFromJSON(json['historicalVol']),
		'putCall': GetVaultMarketOptionAnalyticResponsePutCallFromJSON(json['putCall']),
		'expiries': ((json['expiries'] as Array<any>).map(GetVaultMarketOptionAnalyticResponseExpiriesFromJSON)),
		'smile': !exists(json, 'smile') ? undefined : GetVaultMarketOptionAnalyticResponseSmileFromJSON(json['smile']),
		'surface': !exists(json, 'surface') ? undefined : GetVaultMarketOptionAnalyticResponseSurfaceFromJSON(json['surface']),
		'label': json['label'],
		'quality': json['quality'],
		'derived': json['derived'],
	};
}
export function GetVaultMarketOptionAnalyticResponseToJSON(value?: GetVaultMarketOptionAnalyticResponse | null): any {
	if (value == null) return value;
	return {
		'underlying': GetVaultMarketOptionAnalyticResponseUnderlyingToJSON(value.underlying),
		'rate': value.rate,
		'refVol': value.refVol,
		'iv': GetVaultMarketOptionAnalyticResponseIvToJSON(value.iv),
		'historicalVol': GetVaultMarketOptionAnalyticResponseHistoricalVolToJSON(value.historicalVol),
		'putCall': GetVaultMarketOptionAnalyticResponsePutCallToJSON(value.putCall),
		'expiries': ((value.expiries as Array<any>).map(GetVaultMarketOptionAnalyticResponseExpiriesToJSON)),
		'smile': GetVaultMarketOptionAnalyticResponseSmileToJSON(value.smile),
		'surface': GetVaultMarketOptionAnalyticResponseSurfaceToJSON(value.surface),
		'label': value.label,
		'quality': value.quality,
		'derived': value.derived,
	};
}
