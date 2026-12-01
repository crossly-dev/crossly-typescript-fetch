import { PathBase64, PathBase64FromJSON, PathBase64ToJSON } from '../common/PathBase64.ts';
export interface CreateWorldGamePackageRequest {
	files: Array<PathBase64>;
	piecePriceBaseUnits?: string;
	maxSupply?: number | null;
	/** false: store it as a DRAFT, checked but not queued for review (games/lifecycle.ts submits it later). */
	submit?: boolean;
}
export function CreateWorldGamePackageRequestFromJSON(json: any): CreateWorldGamePackageRequest {
	return CreateWorldGamePackageRequestFromJSONTyped(json, false);
}
export function CreateWorldGamePackageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageRequest {
	if (json == null) return json;
	return {
		'files': ((json['files'] as Array<any>).map(PathBase64FromJSON)),
		'piecePriceBaseUnits': json['piecePriceBaseUnits'] ?? undefined,
		'maxSupply': json['maxSupply'] ?? undefined,
		'submit': json['submit'] ?? undefined,
	};
}
export function CreateWorldGamePackageRequestToJSON(value?: CreateWorldGamePackageRequest | null): any {
	if (value == null) return value;
	return {
		'files': ((value.files as Array<any>).map(PathBase64ToJSON)),
		'piecePriceBaseUnits': value.piecePriceBaseUnits,
		'maxSupply': value.maxSupply,
		'submit': value.submit,
	};
}
