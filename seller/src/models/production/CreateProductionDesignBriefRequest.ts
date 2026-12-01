import { exists } from '../../runtime.ts';
import { CreateProductionDesignBriefRequestBox, CreateProductionDesignBriefRequestBoxFromJSON, CreateProductionDesignBriefRequestBoxToJSON } from './CreateProductionDesignBriefRequestBox.ts';
export interface CreateProductionDesignBriefRequest {
	materials?: string | null;
	finish?: string | null;
	colorway?: string | null;
	packaging?: string | null;
	dimensions?: string | null;
	notes?: string | null;
	referenceImageUrls?: Array<string>;
	box?: CreateProductionDesignBriefRequestBox | null;
}
export function CreateProductionDesignBriefRequestFromJSON(json: any): CreateProductionDesignBriefRequest {
	return CreateProductionDesignBriefRequestFromJSONTyped(json, false);
}
export function CreateProductionDesignBriefRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignBriefRequest {
	if (json == null) return json;
	return {
		'materials': json['materials'] ?? undefined,
		'finish': json['finish'] ?? undefined,
		'colorway': json['colorway'] ?? undefined,
		'packaging': json['packaging'] ?? undefined,
		'dimensions': json['dimensions'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'referenceImageUrls': json['referenceImageUrls'] ?? undefined,
		'box': !exists(json, 'box') ? undefined : CreateProductionDesignBriefRequestBoxFromJSON(json['box']),
	};
}
export function CreateProductionDesignBriefRequestToJSON(value?: CreateProductionDesignBriefRequest | null): any {
	if (value == null) return value;
	return {
		'materials': value.materials,
		'finish': value.finish,
		'colorway': value.colorway,
		'packaging': value.packaging,
		'dimensions': value.dimensions,
		'notes': value.notes,
		'referenceImageUrls': value.referenceImageUrls,
		'box': CreateProductionDesignBriefRequestBoxToJSON(value.box),
	};
}
