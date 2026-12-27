# Nested HCU binary bundle audit

The uploaded Windows-Skydive archive contains `source/bin/hcu.zip`. This nested package was inspected at the ZIP metadata/license level; its executables were not run or reverse-engineered.

| Nested file | Uncompressed size | SHA-256 |
|---|---:|---|
| `computer-use.exe` | 6,635,008 bytes | `cef7542d4e630ed783a5cfa56dfe0135a39de3fd888bbbcc85d36fe22a8e3441` |
| `computer-use-input-ack.dll` | 2,560 bytes | `db60f08d4867e113339373be6ea222a68823d7ad75cc5541cfd17a2a5fa75ac3` |
| `computer-use-windows-provider.exe` | 162,958,626 bytes | `83ed8e0ac259f859b759303953f5e2cb8d44a8b1e7dee735452891782f7b8fc9` |
| `LICENSE.txt` | 1,084 bytes | `00c4af1890432e7972d4e760d99d870edcfd4734f8697166257a780326a5867d` |

The nested archive contains two Windows executables, a DLL and an MIT `LICENSE.txt` naming the Hybrid Computer Use authors. Preserve this nested license with the binaries. Because these are compiled binaries, the file-level source audit marks them as opaque bundled artifacts; their behavior is not established by this static review.
