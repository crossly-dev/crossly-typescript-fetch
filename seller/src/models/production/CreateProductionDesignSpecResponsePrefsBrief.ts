import { exists } from '../../runtime.ts';
import { CreateProductionDesignSpecResponsePrefsBriefBox, CreateProductionDesignSpecResponsePrefsBriefBoxFromJSON, CreateProductionDesignSpecResponsePrefsBriefBoxToJSON } from './CreateProductionDesignSpecResponsePrefsBriefBox.ts';
export interface CreateProductionDesignSpecResponsePrefsBrief {
	materials?: string | null;
	finish?: string | null;
	colorway?: string | null;
	/** Free-text packaging note (kept for back-compat; prefer `box` for detail). */
	packaging?: string | null;
	dimensions?: string | null;
	notes?: string | null;
	referenceImageUrls?: Array<string> | null;
	box?: CreateProductionDesignSpecResponsePrefsBriefBox | null;
}
export function CreateProductionDesignSpecResponsePrefsBriefFromJSON(json: any): CreateProductionDesignSpecResponsePrefsBrief {
	return CreateProductionDesignSpecResponsePrefsBriefFromJSONTyped(json, false);
}
export function CreateProductionDesignSpecResponsePrefsBriefFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignSpecResponsePrefsBrief {
	if (json == null) return json;
	return {
		'materials': json['materials'] ?? undefined,
		'finish': json['finish'] ?? undefined,
		'colorway': json['colorway'] ?? undefined,
		'packaging': json['packaging'] ?? undefined,
		'dimensions': json['dimensions'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'referenceImageUrls': json['referenceImageUrls'] ?? undefined,
		'box': !exists(json, 'box') ? undefined : CreateProductionDesignSpecResponsePrefsBriefBoxFromJSON(json['box']),
	};
}
export function CreateProductionDesignSpecResponsePrefsBriefToJSON(value?: CreateProductionDesignSpecResponsePrefsBrief | null): any {
	if (value == null) return value;
	return {
		'materials': value.materials,
		'finish': value.finish,
		'colorway': value.colorway,
		'packaging': value.packaging,
		'dimensions': value.dimensions,
		'notes': value.notes,
		'referenceImageUrls': value.referenceImageUrls,
		'box': CreateProductionDesignSpecResponsePrefsBriefBoxToJSON(value.box),
	};
}
