import { type CollectionVersionSearch } from 'src/api';

class Summary {
  total_count: number;
  contents: {
    module: number;
    role: number;
    plugin: number;
    dependency: number;
    // playbook: number;
  };
}

export function convertContentSummaryCounts({
  content_counts,
  dependencies,
}: CollectionVersionSearch['collection_version']): Summary {
  const moduleCount = content_counts?.module ?? 0;
  const roleCount = content_counts?.role ?? 0;
  const pluginCount = content_counts?.plugin ?? 0;
  const summary: Summary = {
    total_count: moduleCount + roleCount + pluginCount,
    contents: {
      module: moduleCount,
      role: roleCount,
      plugin: pluginCount,
      dependency: Object.keys(dependencies).length,
    },
  };

  return summary;
}
