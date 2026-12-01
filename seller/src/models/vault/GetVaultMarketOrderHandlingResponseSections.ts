export interface GetVaultMarketOrderHandlingResponseSections {
	heading: string;
	lines: Array<string>;
}
export function GetVaultMarketOrderHandlingResponseSectionsFromJSON(json: any): GetVaultMarketOrderHandlingResponseSections {
	return GetVaultMarketOrderHandlingResponseSectionsFromJSONTyped(json, false);
}
export function GetVaultMarketOrderHandlingResponseSectionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOrderHandlingResponseSections {
	if (json == null) return json;
	return {
		'heading': json['heading'],
		'lines': json['lines'],
	};
}
export function GetVaultMarketOrderHandlingResponseSectionsToJSON(value?: GetVaultMarketOrderHandlingResponseSections | null): any {
	if (value == null) return value;
	return {
		'heading': value.heading,
		'lines': value.lines,
	};
}
