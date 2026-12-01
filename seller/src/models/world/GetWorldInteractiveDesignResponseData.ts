import { exists } from '../../runtime.ts';
import { GetWorldInteractiveDesignResponseDataValidation, GetWorldInteractiveDesignResponseDataValidationFromJSON, GetWorldInteractiveDesignResponseDataValidationToJSON } from './GetWorldInteractiveDesignResponseDataValidation.ts';
import { GetWorldInteractiveDesignResponseDataVersions, GetWorldInteractiveDesignResponseDataVersionsFromJSON, GetWorldInteractiveDesignResponseDataVersionsToJSON } from './GetWorldInteractiveDesignResponseDataVersions.ts';
export interface GetWorldInteractiveDesignResponseData {
	draftSource: string;
	validation: GetWorldInteractiveDesignResponseDataValidation;
	versions: Array<GetWorldInteractiveDesignResponseDataVersions>;
	id: string;
	handle: string;
	name: string;
	description?: string | null;
	footprint: string;
	tint: string;
	priceBaseUnits: string;
	maxSupply?: number | null;
	model: string;
	decorValue: string;
	cosmeticId?: string | null;
	liveVersion?: number | null;
	withdrawnReason?: string | null;
	archivedAt?: Date | null;
	draftUpdatedAt: Date;
	createdAt: Date;
}
export function GetWorldInteractiveDesignResponseDataFromJSON(json: any): GetWorldInteractiveDesignResponseData {
	return GetWorldInteractiveDesignResponseDataFromJSONTyped(json, false);
}
export function GetWorldInteractiveDesignResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldInteractiveDesignResponseData {
	if (json == null) return json;
	return {
		'draftSource': json['draftSource'],
		'validation': GetWorldInteractiveDesignResponseDataValidationFromJSON(json['validation']),
		'versions': ((json['versions'] as Array<any>).map(GetWorldInteractiveDesignResponseDataVersionsFromJSON)),
		'id': json['id'],
		'handle': json['handle'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'footprint': json['footprint'],
		'tint': json['tint'],
		'priceBaseUnits': json['priceBaseUnits'],
		'maxSupply': json['maxSupply'] ?? undefined,
		'model': json['model'],
		'decorValue': json['decorValue'],
		'cosmeticId': json['cosmeticId'] ?? undefined,
		'liveVersion': json['liveVersion'] ?? undefined,
		'withdrawnReason': json['withdrawnReason'] ?? undefined,
		'archivedAt': !exists(json, 'archivedAt') ? undefined : (json['archivedAt'] === null ? null : new Date(json['archivedAt'])),
		'draftUpdatedAt': (new Date(json['draftUpdatedAt'])),
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function GetWorldInteractiveDesignResponseDataToJSON(value?: GetWorldInteractiveDesignResponseData | null): any {
	if (value == null) return value;
	return {
		'draftSource': value.draftSource,
		'validation': GetWorldInteractiveDesignResponseDataValidationToJSON(value.validation),
		'versions': ((value.versions as Array<any>).map(GetWorldInteractiveDesignResponseDataVersionsToJSON)),
		'id': value.id,
		'handle': value.handle,
		'name': value.name,
		'description': value.description,
		'footprint': value.footprint,
		'tint': value.tint,
		'priceBaseUnits': value.priceBaseUnits,
		'maxSupply': value.maxSupply,
		'model': value.model,
		'decorValue': value.decorValue,
		'cosmeticId': value.cosmeticId,
		'liveVersion': value.liveVersion,
		'withdrawnReason': value.withdrawnReason,
		'archivedAt': value.archivedAt === undefined ? undefined : (value.archivedAt === null ? null : value.archivedAt.toISOString()),
		'draftUpdatedAt': (value.draftUpdatedAt.toISOString()),
		'createdAt': (value.createdAt.toISOString()),
	};
}
