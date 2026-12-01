export interface CreateProductionDesignBriefRequestBox {
	boxType?: string | null;
	dimensions?: string | null;
	exteriorFinish?: string | null;
	exteriorPrint?: string | null;
	interiorPrint?: string | null;
	insert?: string | null;
	closure?: string | null;
	hangtag?: boolean;
	numberedCoa?: boolean;
	extras?: string | null;
	notes?: string | null;
}
export function CreateProductionDesignBriefRequestBoxFromJSON(json: any): CreateProductionDesignBriefRequestBox {
	return CreateProductionDesignBriefRequestBoxFromJSONTyped(json, false);
}
export function CreateProductionDesignBriefRequestBoxFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignBriefRequestBox {
	if (json == null) return json;
	return {
		'boxType': json['boxType'] ?? undefined,
		'dimensions': json['dimensions'] ?? undefined,
		'exteriorFinish': json['exteriorFinish'] ?? undefined,
		'exteriorPrint': json['exteriorPrint'] ?? undefined,
		'interiorPrint': json['interiorPrint'] ?? undefined,
		'insert': json['insert'] ?? undefined,
		'closure': json['closure'] ?? undefined,
		'hangtag': json['hangtag'] ?? undefined,
		'numberedCoa': json['numberedCoa'] ?? undefined,
		'extras': json['extras'] ?? undefined,
		'notes': json['notes'] ?? undefined,
	};
}
export function CreateProductionDesignBriefRequestBoxToJSON(value?: CreateProductionDesignBriefRequestBox | null): any {
	if (value == null) return value;
	return {
		'boxType': value.boxType,
		'dimensions': value.dimensions,
		'exteriorFinish': value.exteriorFinish,
		'exteriorPrint': value.exteriorPrint,
		'interiorPrint': value.interiorPrint,
		'insert': value.insert,
		'closure': value.closure,
		'hangtag': value.hangtag,
		'numberedCoa': value.numberedCoa,
		'extras': value.extras,
		'notes': value.notes,
	};
}
