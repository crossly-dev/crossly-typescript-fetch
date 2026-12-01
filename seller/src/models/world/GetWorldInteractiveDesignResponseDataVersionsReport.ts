export interface GetWorldInteractiveDesignResponseDataVersionsReport {
	errors?: Array<{ [key: string]: any; }> | null;
	warnings?: Array<{ [key: string]: any; }> | null;
	stats?: { [key: string]: any; } | null;
	/** The dry run's result: 'dryrun_ok', or the reason the document was killed. */
	dryRun?: string | null;
}
export function GetWorldInteractiveDesignResponseDataVersionsReportFromJSON(json: any): GetWorldInteractiveDesignResponseDataVersionsReport {
	return GetWorldInteractiveDesignResponseDataVersionsReportFromJSONTyped(json, false);
}
export function GetWorldInteractiveDesignResponseDataVersionsReportFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldInteractiveDesignResponseDataVersionsReport {
	if (json == null) return json;
	return {
		'errors': json['errors'] ?? undefined,
		'warnings': json['warnings'] ?? undefined,
		'stats': json['stats'] ?? undefined,
		'dryRun': json['dryRun'] ?? undefined,
	};
}
export function GetWorldInteractiveDesignResponseDataVersionsReportToJSON(value?: GetWorldInteractiveDesignResponseDataVersionsReport | null): any {
	if (value == null) return value;
	return {
		'errors': value.errors,
		'warnings': value.warnings,
		'stats': value.stats,
		'dryRun': value.dryRun,
	};
}
