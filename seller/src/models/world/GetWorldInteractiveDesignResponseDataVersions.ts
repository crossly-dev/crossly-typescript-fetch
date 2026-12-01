import { exists } from '../../runtime.ts';
import { GetWorldInteractiveDesignResponseDataVersionsReport, GetWorldInteractiveDesignResponseDataVersionsReportFromJSON, GetWorldInteractiveDesignResponseDataVersionsReportToJSON } from './GetWorldInteractiveDesignResponseDataVersionsReport.ts';
export interface GetWorldInteractiveDesignResponseDataVersions {
	source?: string | null;
	id: string;
	version: number;
	state: string;
	sha256: string;
	bytes: number;
	report: GetWorldInteractiveDesignResponseDataVersionsReport;
	submittedAt: Date;
	decisionNote?: string | null;
	decidedAt?: Date | null;
	withdrawnAt?: Date | null;
	withdrawnReason?: string | null;
}
export function GetWorldInteractiveDesignResponseDataVersionsFromJSON(json: any): GetWorldInteractiveDesignResponseDataVersions {
	return GetWorldInteractiveDesignResponseDataVersionsFromJSONTyped(json, false);
}
export function GetWorldInteractiveDesignResponseDataVersionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldInteractiveDesignResponseDataVersions {
	if (json == null) return json;
	return {
		'source': json['source'] ?? undefined,
		'id': json['id'],
		'version': json['version'],
		'state': json['state'],
		'sha256': json['sha256'],
		'bytes': json['bytes'],
		'report': GetWorldInteractiveDesignResponseDataVersionsReportFromJSON(json['report']),
		'submittedAt': (new Date(json['submittedAt'])),
		'decisionNote': json['decisionNote'] ?? undefined,
		'decidedAt': !exists(json, 'decidedAt') ? undefined : (json['decidedAt'] === null ? null : new Date(json['decidedAt'])),
		'withdrawnAt': !exists(json, 'withdrawnAt') ? undefined : (json['withdrawnAt'] === null ? null : new Date(json['withdrawnAt'])),
		'withdrawnReason': json['withdrawnReason'] ?? undefined,
	};
}
export function GetWorldInteractiveDesignResponseDataVersionsToJSON(value?: GetWorldInteractiveDesignResponseDataVersions | null): any {
	if (value == null) return value;
	return {
		'source': value.source,
		'id': value.id,
		'version': value.version,
		'state': value.state,
		'sha256': value.sha256,
		'bytes': value.bytes,
		'report': GetWorldInteractiveDesignResponseDataVersionsReportToJSON(value.report),
		'submittedAt': (value.submittedAt.toISOString()),
		'decisionNote': value.decisionNote,
		'decidedAt': value.decidedAt === undefined ? undefined : (value.decidedAt === null ? null : value.decidedAt.toISOString()),
		'withdrawnAt': value.withdrawnAt === undefined ? undefined : (value.withdrawnAt === null ? null : value.withdrawnAt.toISOString()),
		'withdrawnReason': value.withdrawnReason,
	};
}
