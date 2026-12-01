import { exists } from '../../runtime.ts';
import { CreateWorldInteractiveDesignSubmitResponseDataVersionReportStats, CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsFromJSON, CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsToJSON } from './CreateWorldInteractiveDesignSubmitResponseDataVersionReportStats.ts';
export interface CreateWorldInteractiveDesignSubmitResponseDataVersionReport {
	errors?: Array<{ [key: string]: any; }> | null;
	warnings?: Array<{ [key: string]: any; }> | null;
	stats?: CreateWorldInteractiveDesignSubmitResponseDataVersionReportStats | null;
	/** The dry run's result: 'dryrun_ok', or the reason the document was killed. */
	dryRun?: string | null;
}
export function CreateWorldInteractiveDesignSubmitResponseDataVersionReportFromJSON(json: any): CreateWorldInteractiveDesignSubmitResponseDataVersionReport {
	return CreateWorldInteractiveDesignSubmitResponseDataVersionReportFromJSONTyped(json, false);
}
export function CreateWorldInteractiveDesignSubmitResponseDataVersionReportFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignSubmitResponseDataVersionReport {
	if (json == null) return json;
	return {
		'errors': json['errors'] ?? undefined,
		'warnings': json['warnings'] ?? undefined,
		'stats': !exists(json, 'stats') ? undefined : CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsFromJSON(json['stats']),
		'dryRun': json['dryRun'] ?? undefined,
	};
}
export function CreateWorldInteractiveDesignSubmitResponseDataVersionReportToJSON(value?: CreateWorldInteractiveDesignSubmitResponseDataVersionReport | null): any {
	if (value == null) return value;
	return {
		'errors': value.errors,
		'warnings': value.warnings,
		'stats': CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsToJSON(value.stats),
		'dryRun': value.dryRun,
	};
}
