// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
package methodology

import "embed"

// builtinMasteryFS is the offline baseline shipped with every backend binary.
// GitHub remains the update source, but first launch never depends on network access.
//
//go:embed builtin/manifest.json builtin/documents/*.md
var builtinMasteryFS embed.FS
