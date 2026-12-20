// Auto-generated from middle.network OpenAPI spec (0.1.0) - 79 operations.
// Regenerate with: npm run generate
import type { INodeProperties } from 'n8n-workflow';
import {
	handleMiddleNetworkResponse,
	prepareDmarcReportRequest,
	prepareTlsRptReportRequest,
} from './errorHandler';

export const middleNetworkProperties: INodeProperties[] = [
	{
		"displayName": "Resource",
		"name": "resource",
		"type": "options",
		"noDataExpression": true,
		"options": [
			{
				"value": "certificate",
				"name": "Certificate & TLS"
			},
			{
				"value": "converter",
				"name": "Converter & Decoder"
			},
			{
				"value": "dns",
				"name": "DNS"
			},
			{
				"value": "email",
				"name": "Email"
			},
			{
				"value": "network",
				"name": "Network & Ownership"
			},
			{
				"value": "website",
				"name": "Website"
			}
		],
		"default": "certificate"
	},
	{
		"displayName": "Operation",
		"name": "operation",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"certificate"
				]
			}
		},
		"options": [
			{
				"name": "Check HTTP/2, HTTP/3 & TLS Support",
				"value": "protocols",
				"action": "Check HTTP/2, HTTP/3 (QUIC), TLS 1.3, and live IPv6 reachability for a domain",
				"description": "Check HTTP/2, HTTP/3 (QUIC) and live IPv6 reachability",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/protocols",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check Post-Quantum Cryptography (PQC) Readiness",
				"value": "pqc-readiness",
				"action": "Audit Post-Quantum Cryptography (PQC / quantum-safe) TLS 1.3 ML-KEM readiness, mail STARTTLS, and CycloneDX 1.6 Cryptographic Bill of Materials (CBOM)",
				"description": "Check post-quantum TLS (ML-KEM), ClientHello drops, mail encryption and export a CBOM",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/pqc-readiness",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Decode Certificate or CSR",
				"value": "cert-decoder",
				"action": "Decode a PEM certificate or CSR",
				"description": "Decode a PEM certificate, chain or CSR locally in your browser",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/cert-decoder",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Decode JA4 Fingerprint",
				"value": "ja4",
				"action": "Decode a JA4 or JA4+ fingerprint",
				"description": "Decode JA4 and JA4+ TLS, HTTP, TCP, X.509 and SSH fingerprints",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/ja4",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Inspect SSL / TLS Certificate",
				"value": "tls",
				"action": "Inspect live TLS certificate chain, protocol versions, ciphers, and ML-KEM post-quantum key exchange",
				"description": "Check the certificate, chain, expiry, TLS versions and post-quantum key exchange",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/tls",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Search Certificate Transparency Logs",
				"value": "ct-logs",
				"action": "Search certificate transparency logs for a domain",
				"description": "Every certificate issued for a domain",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/ct-logs",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			}
		],
		"default": "protocols"
	},
	{
		"displayName": "Operation",
		"name": "operation",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"converter"
				]
			}
		},
		"options": [
			{
				"name": "Calculate Subnet / CIDR",
				"value": "subnet",
				"action": "Calculate subnet masks, ranges, and usable hosts for a CIDR (Classless Inter-Domain Routing) block",
				"description": "Network, broadcast, range and host count for a CIDR",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/subnet",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Convert IP Address Format",
				"value": "ip-convert",
				"action": "Convert an IP address between decimal, hex, binary, and IPv6 forms",
				"description": "IP to decimal, hex, binary and IPv6 forms",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/ip-convert",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Convert MAC to IPv6",
				"value": "mac-ipv6",
				"action": "Convert a MAC address to an EUI-64 IPv6 address",
				"description": "Turn a MAC address into its IPv6 link-local address, and back",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/mac-ipv6",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Convert Punycode / IDN",
				"value": "punycode",
				"action": "Convert between Unicode Internationalised Domain Names (IDN) and Punycode with homograph spoofing checks",
				"description": "Convert international domains and spot look-alikes",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/punycode",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Convert Timestamp or TTL",
				"value": "time-convert",
				"action": "Convert Unix timestamps, ISO dates, or DNS TTL values",
				"description": "Unix timestamps, dates and TTLs, converted",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/time-convert",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Encode or Decode Text",
				"value": "encoders",
				"action": "Encode or decode Base64, Base64URL, URL, Hex, or JSON Web Token (JWT) text",
				"description": "Decode Base64, URL encoding, hex and JWTs",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/encoders",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Look Up MAC Vendor",
				"value": "mac-vendor",
				"action": "Look up the IEEE OUI hardware vendor, country, and category for a MAC address",
				"description": "Which company made a network card?",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/mac-vendor",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Look Up User-Agent",
				"value": "user-agent",
				"action": "Identify a browser, crawler, or verified bot from a User-Agent string",
				"description": "Identify a User-Agent from your logs or look up a bot by name",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/user-agent",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			}
		],
		"default": "subnet"
	},
	{
		"displayName": "Operation",
		"name": "operation",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				]
			}
		},
		"options": [
			{
				"name": "Check DNS Blocklists (100+ Filter Lists)",
				"value": "dns-blocklists",
				"action": "Check a domain and its CNAME targets against 100+ DNS filter and threat blocklists",
				"description": "Check 100+ AdGuard, Pi-hole, HaGeZi, OISD, and threat DNS blocklists",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dns-blocklists",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check DNS Health",
				"value": "dns-health",
				"action": "Run a DNS health check on a domain",
				"description": "Test each nameserver: answers, SOA serials, timing",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dns-health",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check DNS Propagation",
				"value": "dns-propagation",
				"action": "Check global DNS propagation and Geo-DNS consensus for a domain",
				"description": "See whether a DNS change has spread to resolvers",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dns-propagation",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Compare Authoritative vs Cached",
				"value": "dns-auth-vs-cache",
				"action": "Compare authoritative and cached DNS answers across regions",
				"description": "Compare the source of truth with what resolvers cache",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dns-auth-vs-cache",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Find Subdomains",
				"value": "subdomains",
				"action": "Discover live subdomains and flag dangling CNAME subdomain takeover risks for a domain",
				"description": "Find live subdomains from certificate logs and common names",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/subdomains",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Format Zone File",
				"value": "zone-format",
				"action": "Parse and format a BIND or Azure DNS zone file",
				"description": "Lint and tidy a BIND zone file",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/zone-format",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true,
						"body": {
							"input": {}
						}
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "List Probe Locations",
				"value": "list-probes",
				"action": "List available global probe locations and tier limits",
				"description": "List canonical <country>-<city> probe region IDs, cities, countries, continents, and tier caps to use with global operations",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/probes",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Look Up All DNS Records",
				"value": "dns-lookup",
				"action": "Look up all DNS records for a domain",
				"description": "Every common DNS record for a domain, explained",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dns-lookup",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Look Up Reverse DNS (PTR)",
				"value": "reverse-dns",
				"action": "Look up reverse DNS PTR records for an IP address",
				"description": "Find the hostname behind an IP address (PTR)",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/reverse-dns",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Look Up Single DNS Record",
				"value": "dns-record",
				"action": "Look up a single DNS record type for a domain",
				"description": "Look up one record type, with response code and timing",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dns-record",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Pre-Check Zone on Nameserver",
				"value": "zone-precheck",
				"action": "Pre-check a domain zone (live or uploaded BIND/Azure file) against new or current nameservers",
				"description": "Check new nameservers or a zone file before you switch",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/zone-precheck",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true,
						"body": {
							"input": {}
						}
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Test DNS Resolver Speed",
				"value": "dns-speed",
				"action": "Compare DNS resolver response times globally",
				"description": "Time public resolvers, cached and uncached",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dns-speed",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Validate DNSSEC",
				"value": "dnssec",
				"action": "Validate DNSSEC (Domain Name System Security Extensions) chain and signatures for a domain",
				"description": "Validate the DNSSEC chain of trust",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dnssec",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			}
		],
		"default": "dns-blocklists"
	},
	{
		"displayName": "Operation",
		"name": "operation",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				]
			}
		},
		"options": [
			{
				"name": "Analyse DMARC Report",
				"value": "dmarc-reports",
				"action": "Analyse a DMARC aggregate report (.xml, .gz, .zip, or pasted XML)",
				"description": "Upload .xml, .gz or .zip DMARC reports, or paste XML",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dmarc-reports",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true,
						"body": {
							"input": {}
						}
					},
					"send": {
						"preSend": [
							prepareDmarcReportRequest
						]
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Analyse Email Headers",
				"value": "email-headers",
				"action": "Parse email headers, hops, and authentication results",
				"description": "Trace an email's path and authentication results",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/email-headers",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Analyse TLS-RPT Report",
				"value": "tls-rpt-reports",
				"action": "Analyse an SMTP TLS-RPT report (.json, .json.gz, .gz, .zip, or pasted JSON)",
				"description": "Upload .json.gz, .json or .zip TLS-RPT reports, or paste JSON",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/tls-rpt-reports",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true,
						"body": {
							"input": {}
						}
					},
					"send": {
						"preSend": [
							prepareTlsRptReportRequest
						]
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check BIMI",
				"value": "bimi",
				"action": "Check BIMI (Brand Indicators for Message Identification) records and VMC/CMC logo for a domain",
				"description": "Check your brand logo record for inboxes",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/bimi",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check Blacklists (DNSBL)",
				"value": "blacklist",
				"action": "Check an IP address or domain against email blacklists",
				"description": "Check an IP or domain against spam blacklists",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/blacklist",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check Bulk Sender Compliance",
				"value": "bulk-sender",
				"action": "Check Google, Yahoo, and Outlook bulk email sender compliance for a domain",
				"description": "Check the Gmail, Yahoo and Outlook sender rules",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/bulk-sender",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check DANE / TLSA",
				"value": "dane",
				"action": "Check DANE (DNS-Based Authentication of Named Entities) TLSA records and mail server certificate match",
				"description": "Check TLSA records for your mail servers",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dane",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check Disposable / Burner Email",
				"value": "disposable-email",
				"action": "Check whether an email address or domain is a disposable or burner inbox",
				"description": "Detect throwaway, temporary, and burner-MX email domains",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/disposable-email",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check DKIM",
				"value": "dkim",
				"action": "Check DKIM (DomainKeys Identified Mail) signing keys for a domain",
				"description": "Find DKIM keys and check their strength",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dkim",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check DMARC",
				"value": "dmarc",
				"action": "Check the DMARC (Domain-based Message Authentication) policy for a domain",
				"description": "Read the DMARC policy and reporting setup",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dmarc",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check MTA-STS",
				"value": "mta-sts",
				"action": "Check MTA-STS (Mail Transfer Agent Strict Transport Security) encryption policy for a domain",
				"description": "Check encryption is enforced for incoming mail",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/mta-sts",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check SPF",
				"value": "spf",
				"action": "Check the SPF (Sender Policy Framework) record and lookup count for a domain",
				"description": "Validate SPF and count the 10 DNS lookups",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/spf",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check TLS-RPT",
				"value": "tls-rpt",
				"action": "Check the SMTP TLS reporting (TLS-RPT) record for a domain",
				"description": "Check you get reports when secure delivery fails",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/tls-rpt",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Generate Email Auth Record",
				"value": "email-generators",
				"action": "Generate an SPF, DMARC, DKIM, BIMI, or MTA-STS DNS record",
				"description": "Build SPF, DMARC, DKIM, BIMI and MTA-STS records",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/email-generators",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true,
						"body": {
							"input": {}
						}
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Get Domain Email Score",
				"value": "email-score",
				"action": "Run an overall email deliverability score check for a domain",
				"description": "One score out of 100 for a domain's email setup",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/email-score",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Look Up MX Records",
				"value": "mx",
				"action": "Look up mail exchange (MX) records for a domain",
				"description": "Find the mail servers and check they resolve",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/mx",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Test SMTP & STARTTLS",
				"value": "smtp",
				"action": "Connect to mail servers to test SMTP banner, EHLO, and STARTTLS",
				"description": "Connect to a mail server and test STARTTLS",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/smtp",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			}
		],
		"default": "dmarc-reports"
	},
	{
		"displayName": "Operation",
		"name": "operation",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				]
			}
		},
		"options": [
			{
				"name": "Check Domain Age & Expiry",
				"value": "domain-age",
				"action": "Check registration age, expiry, and registrar for a domain",
				"description": "How old is a domain and when does it expire?",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/domain-age",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check Domain Availability",
				"value": "domain-available",
				"action": "Check whether a domain name appears available or registered",
				"description": "Is a domain name free to register?",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/domain-available",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check Open TCP Ports",
				"value": "port-check",
				"action": "Check up to 10 TCP ports on a host from global probes",
				"description": "Is a port open, closed or filtered?",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/port-check",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Look Up BGP / ASN",
				"value": "asn",
				"action": "Look up Border Gateway Protocol (BGP), Autonomous System Number (ASN), and RPKI details for an IP or AS number",
				"description": "A network's prefixes, upstreams, peers, exchanges and history",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/asn",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Look Up Bulk IPs",
				"value": "bulk-ip",
				"action": "Look up up to 50 IP addresses in one request",
				"description": "Look up to 50 IPs at once: owner, network, country, hostname",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/bulk-ip",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Look Up Domain WHOIS / RDAP",
				"value": "whois",
				"action": "Look up domain WHOIS and Registration Data Access Protocol (RDAP) registration records",
				"description": "Registrar, dates, status and nameservers for a domain",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/whois",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Look Up IP Geolocation",
				"value": "geoip",
				"action": "Look up geographic location and network for an IP address",
				"description": "Where in the world is an IP address?",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/geoip",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Look Up IP WHOIS / RDAP",
				"value": "whois-ip",
				"action": "Look up WHOIS and RDAP ownership records for an IP address",
				"description": "Who owns an IP address, and who to tell about abuse",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/whois-ip",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Poll Pending ASN Parts",
				"value": "asn-parts",
				"action": "Poll cached slow RIPEstat parts for an ASN lookup",
				"description": "Read cached background RIPEstat downloads (history and visibility) after Look Up BGP / ASN returns data.pending without spending daily quota",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/asn/parts",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Run Domain Health Check",
				"value": "health-check",
				"action": "Run an all-in-one Domain Health Check across DNS, email, web, TLS, network, and ownership",
				"description": "Run a complete Domain Health Check returning a 0 to 100 score, plain-English and technical findings, and copy-paste fixes (15 units)",
				"routing": {
					"request": {
						"method": "GET",
						"url": "/v1/health",
						"qs": {
							"format": "json"
						},
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Run Domain Report",
				"value": "domain-report",
				"action": "Run a combined DNS, email, web, TLS, and ownership report for a domain",
				"description": "Registration, DNS, email, web and hosting on one page",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/domain-report",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Run ICMP Ping",
				"value": "ping",
				"action": "Run ICMP ping latency and loss tests from global probes",
				"description": "Ping a host and measure round-trip time and loss",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/ping",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Run MTR Path Test",
				"value": "mtr",
				"action": "Run a combined ping and traceroute (My Traceroute / MTR) from global probes",
				"description": "Traceroute plus loss and jitter at every hop",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/mtr",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Run TCP Ping",
				"value": "tcp-ping",
				"action": "Measure TCP handshake latency to a host and port from global probes",
				"description": "Time TCP connections to a port, even when ping is blocked",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/tcp-ping",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Run TCP Traceroute",
				"value": "tcp-traceroute",
				"action": "Trace the network path to a host over a specific TCP port",
				"description": "Traceroute over TCP to get through firewalls",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/tcp-traceroute",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Run Traceroute",
				"value": "traceroute",
				"action": "Trace the network path to a host from global probes",
				"description": "Trace the path packets take to a host",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/traceroute",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Scan Common Service Ports",
				"value": "port-scan",
				"action": "Scan common service ports on an authorised host to verify firewall exposure",
				"description": "Scan 17 common ports and flag risky ones",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/port-scan",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Test Path MTU",
				"value": "mtu",
				"action": "Measure Path Maximum Transmission Unit (Path MTU / PMTUD) and packet fragmentation to a host",
				"description": "Find the largest packet that gets through",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/mtu",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			}
		],
		"default": "domain-age"
	},
	{
		"displayName": "Operation",
		"name": "operation",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				]
			}
		},
		"options": [
			{
				"name": "Check Bot Operator Directory",
				"value": "bot-operator",
				"action": "Verify a bot operator across verified directories and Web Bot Auth keys",
				"description": "Does this domain run a verified bot, and is its key directory healthy?",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/bot-operator",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check Bulk Redirects",
				"value": "bulk-redirects",
				"action": "Trace redirect chains and status codes for up to 25 URLs at once",
				"description": "Check bulk URLs, migration maps and 4-variant canonical redirects at once",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/bulk-redirects",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check Favicon in Search",
				"value": "favicon",
				"action": "Inspect website favicons for Google Search eligibility, crawlability, and pixel sizes",
				"description": "Check favicon markup, robots.txt crawlability, formats and Google Search sizing",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/favicon",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check Global Geo-Blocking",
				"value": "geoblock",
				"action": "Check whether a URL is geo-blocked, censored, or WAF-challenged across regions",
				"description": "See which countries can open a URL and which are blocked",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/geoblock",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check HTTP & Timing",
				"value": "http",
				"action": "Load a URL from global probes and inspect status, headers, and timing",
				"description": "Load a URL and break down DNS, connect, TLS and first byte",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/http",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check Meta Tags & Broken Links",
				"value": "meta-links",
				"action": "Inspect HTML meta tags, Open Graph tags, and broken links on a page",
				"description": "Preview links across 12 search, social and chat apps, audit meta tags and find broken links",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/meta-links",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check robots.txt & Crawler Files",
				"value": "crawler-files",
				"action": "Inspect live robots.txt, sitemap links, and llms.txt on a domain",
				"description": "Check robots.txt, sitemap, llms.txt and security.txt",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/crawler-files",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check Web Bot Auth",
				"value": "web-bot-auth",
				"action": "Validate a bot RFC 9421 Web Bot Auth key directory (/.well-known/http-message-signatures-directory)",
				"description": "Check a bot's signed key directory, or test a signed request",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/web-bot-auth",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Check Website Uptime",
				"value": "is-it-down",
				"action": "Check whether a website is up or down across global probe locations",
				"description": "Is a website down for everyone or just you?",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/is-it-down",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Decode & Build security.txt",
				"value": "security-txt",
				"action": "Decode, validate, or generate an RFC 9116 security.txt file offline",
				"description": "Decode, validate and generate RFC 9116 security.txt files",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/security-txt",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true,
						"body": {
							"input": {}
						}
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Detect Website Technologies",
				"value": "tech-detect",
				"action": "Detect CMS, frameworks, CDN, analytics, and server stack on a URL",
				"description": "Identify technologies visible in a page, its response headers and public DNS",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/tech-detect",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Grade Security Headers",
				"value": "security-headers",
				"action": "Check HSTS, Content Security Policy (CSP), X-Frame-Options, and other HTTP security headers",
				"description": "Grade a site's security headers from A to F",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/security-headers",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Scan for Hostile Payloads",
				"value": "hostile-check",
				"action": "Scan a URL for injection payloads, hidden iframes, or forced downloads",
				"description": "Check if a website sends back attack code such as Log4Shell or script injection",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/hostile-check",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Test & Lint robots.txt",
				"value": "robots-builder",
				"action": "Validate and test robots.txt rules offline against search and AI crawlers",
				"description": "Build, edit and test robots.txt visually with verified bot categories",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/robots-builder",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Test Website Speed & Assets",
				"value": "web-speed",
				"action": "Measure global or regional HTTP/HTTPS phase timings, Time to First Byte (TTFB), compression, and asset weight",
				"description": "Time a page load globally or from any location, and weigh its assets",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/web-speed",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Trace Redirect Chain",
				"value": "redirects",
				"action": "Trace HTTP redirect hops and detect loops for a URL",
				"description": "Trace every redirect from first URL to final page",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/redirects",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			},
			{
				"name": "Validate XML Sitemap",
				"value": "sitemap",
				"action": "Fetch and validate a website XML sitemap and sitemap index",
				"description": "Validate a sitemap, follow its index and spot risks",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/sitemap",
						"returnFullResponse": true,
						"ignoreHttpStatusErrors": true
					},
					"output": {
						"postReceive": [
							handleMiddleNetworkResponse
						]
					}
				}
			}
		],
		"default": "bot-operator"
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"certificate"
				],
				"operation": [
					"protocols"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"certificate"
				],
				"operation": [
					"pqc-readiness"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "The host name or domain to test for post-quantum TLS readiness",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"certificate"
				],
				"operation": [
					"pqc-readiness"
				]
			}
		},
		"options": [
			{
				"displayName": "Include Mail (MX STARTTLS / MTA-STS / DANE)",
				"name": "includeMail",
				"type": "boolean",
				"default": true,
				"description": "Whether to also check primary MX mail server STARTTLS post-quantum support, MTA-STS, DANE, and DNSSEC",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.includeMail"
					}
				}
			},
			{
				"displayName": "Port",
				"name": "port",
				"type": "number",
				"default": 443,
				"typeOptions": {
					"minValue": 1,
					"maxValue": 65535
				},
				"description": "TCP port to test TLS 1.3 post-quantum key exchange on. Ports 443 and 8443 are free; custom ports require a Pro, Team, or Enterprise plan (port 445 is blocked).",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.port"
					}
				}
			},
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getProbeRegions"
				},
				"default": [],
				"description": "Choose from the list, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"certificate"
				],
				"operation": [
					"cert-decoder"
				]
			}
		},
		"required": true,
		"type": "string",
		"typeOptions": {
			"rows": 5
		},
		"default": "",
		"placeholder": "-----BEGIN CERTIFICATE----- MIID… -----END CERTIFICATE-----",
		"description": "A PEM certificate or certificate signing request. Never paste a private key.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"certificate"
				],
				"operation": [
					"ja4"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "t13d1516h2_8daaf6152771_e5627efa2ab1",
		"description": "A JA4 or JA4+ fingerprint string (JA4, JA4_r, JA4S, JA4H, JA4X, JA4T, or JA4SSH)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"certificate"
				],
				"operation": [
					"tls"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "The host name to connect to",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"certificate"
				],
				"operation": [
					"tls"
				]
			}
		},
		"options": [
			{
				"displayName": "Port",
				"name": "port",
				"type": "number",
				"default": 443,
				"typeOptions": {
					"minValue": 1,
					"maxValue": 65535
				},
				"description": "TCP port",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.port"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"certificate"
				],
				"operation": [
					"ct-logs"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"converter"
				],
				"operation": [
					"subnet"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "192.168.1.0/24",
		"description": "A CIDR block or an address and mask",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"converter"
				],
				"operation": [
					"ip-convert"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"description": "An IP address in any common form (dotted, decimal, hex, IPv6)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"converter"
				],
				"operation": [
					"mac-ipv6"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"description": "A MAC address (to build its IPv6 address) or an IPv6 address (to find its MAC)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"converter"
				],
				"operation": [
					"mac-ipv6"
				]
			}
		},
		"options": [
			{
				"displayName": "IPv6 Prefix",
				"name": "prefix",
				"type": "string",
				"default": "",
				"description": "An IPv6 /64 prefix to put in front. Leave out for the link-local fe80::/64.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.prefix",
						"value": "={{$value || undefined}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"converter"
				],
				"operation": [
					"punycode"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"description": "A domain in Unicode or punycode (xn--)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"converter"
				],
				"operation": [
					"time-convert"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"description": "A Unix timestamp (seconds or milliseconds), a date, or a TTL such as 3600 or 1h30m",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"converter"
				],
				"operation": [
					"time-convert"
				]
			}
		},
		"options": [
			{
				"displayName": "Time Zone",
				"name": "timezone",
				"type": "string",
				"default": "",
				"placeholder": "UTC",
				"description": "Optional IANA time zone (such as America/New_York or Australia/Sydney) to format alongside UTC. Defaults to UTC.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.timezone",
						"value": "={{$value || undefined}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"converter"
				],
				"operation": [
					"encoders"
				]
			}
		},
		"required": true,
		"type": "string",
		"typeOptions": {
			"rows": 5
		},
		"default": "",
		"description": "The text to encode or decode",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"converter"
				],
				"operation": [
					"encoders"
				]
			}
		},
		"options": [
			{
				"displayName": "Type",
				"name": "type",
				"type": "options",
				"options": [
					{
						"name": "Auto-Detect",
						"value": "auto"
					},
					{
						"name": "Decode Base64",
						"value": "base64"
					},
					{
						"name": "Decode Base64URL",
						"value": "base64url"
					},
					{
						"name": "Decode Hex",
						"value": "hex"
					},
					{
						"name": "Decode JWT",
						"value": "jwt"
					},
					{
						"name": "Decode URL",
						"value": "url"
					},
					{
						"name": "Encode All Formats",
						"value": "encode"
					},
					{
						"name": "Encode Base64",
						"value": "encode-base64"
					},
					{
						"name": "Encode Base64URL",
						"value": "encode-base64url"
					},
					{
						"name": "Encode Hex",
						"value": "encode-hex"
					},
					{
						"name": "Encode URL",
						"value": "encode-url"
					}
				],
				"default": "auto",
				"description": "What to do. auto guesses from the text",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.type"
					}
				}
			}
		]
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"converter"
				],
				"operation": [
					"mac-vendor"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"description": "A MAC address or its first 6 hex digits",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"converter"
				],
				"operation": [
					"user-agent"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)",
		"description": "A User-Agent header, bot name or operator name",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-blocklists"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-blocklists"
				]
			}
		},
		"options": [
			{
				"displayName": "Blocklist Category",
				"name": "category",
				"type": "options",
				"options": [
					{
						"name": "Ads & Trackers",
						"value": "ads"
					},
					{
						"name": "Policy (Gambling / NSFW / Piracy / Social)",
						"value": "policy"
					},
					{
						"name": "Regional Filter Lists",
						"value": "regional"
					},
					{
						"name": "Risk (Abused TLDs / DynDNS)",
						"value": "risk"
					},
					{
						"name": "Threat (Malware / Phishing / Scam)",
						"value": "threat"
					}
				],
				"default": "ads",
				"description": "Optional category filter: threat (malware/phishing/scam), ads (ad/tracker lists), regional, risk (abused TLDs/bypass/DynDNS), or policy (gambling/NSFW/piracy/social). Leave out to check all categories.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.category"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-health"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-propagation"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-propagation"
				]
			}
		},
		"options": [
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getProbeRegions"
				},
				"default": [],
				"description": "Choose from the list, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Resolvers",
				"name": "resolvers",
				"type": "multiOptions",
				"options": [
					{
						"name": "114DNS",
						"value": "114dns"
					},
					{
						"name": "AdGuard DNS",
						"value": "adguard"
					},
					{
						"name": "AliDNS",
						"value": "alidns"
					},
					{
						"name": "All Resolvers",
						"value": "all"
					},
					{
						"name": "CleanBrowsing",
						"value": "cleanbrowsing"
					},
					{
						"name": "Cloudflare (1.1.1.1)",
						"value": "cloudflare"
					},
					{
						"name": "Comodo Secure DNS",
						"value": "comodo"
					},
					{
						"name": "Control D",
						"value": "controld"
					},
					{
						"name": "DNS.SB",
						"value": "dnssb"
					},
					{
						"name": "DNS4EU",
						"value": "dns4eu"
					},
					{
						"name": "DNSPod",
						"value": "dnspod"
					},
					{
						"name": "Google (8.8.8.8)",
						"value": "google"
					},
					{
						"name": "Hurricane Electric",
						"value": "he"
					},
					{
						"name": "NextDNS",
						"value": "nextdns"
					},
					{
						"name": "OpenDNS",
						"value": "opendns"
					},
					{
						"name": "Quad9 (9.9.9.9)",
						"value": "quad9"
					},
					{
						"name": "Yandex DNS",
						"value": "yandex"
					}
				],
				"default": [],
				"description": "Public resolvers each location asks. Public resolver keys, or [\"all\"]. Leave out for the popular four.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.resolvers",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Type",
				"name": "type",
				"type": "options",
				"options": [
					{
						"name": "A",
						"value": "A"
					},
					{
						"name": "AAAA",
						"value": "AAAA"
					},
					{
						"name": "CAA",
						"value": "CAA"
					},
					{
						"name": "CNAME",
						"value": "CNAME"
					},
					{
						"name": "DNSKEY",
						"value": "DNSKEY"
					},
					{
						"name": "DS",
						"value": "DS"
					},
					{
						"name": "HTTPS",
						"value": "HTTPS"
					},
					{
						"name": "MX",
						"value": "MX"
					},
					{
						"name": "NS",
						"value": "NS"
					},
					{
						"name": "PTR",
						"value": "PTR"
					},
					{
						"name": "SOA",
						"value": "SOA"
					},
					{
						"name": "SRV",
						"value": "SRV"
					},
					{
						"name": "TXT",
						"value": "TXT"
					}
				],
				"default": "A",
				"description": "The record type",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.type"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-auth-vs-cache"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-auth-vs-cache"
				]
			}
		},
		"options": [
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getProbeRegions"
				},
				"default": [],
				"description": "Choose from the list, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Resolvers",
				"name": "resolvers",
				"type": "multiOptions",
				"options": [
					{
						"name": "114DNS",
						"value": "114dns"
					},
					{
						"name": "AdGuard DNS",
						"value": "adguard"
					},
					{
						"name": "AliDNS",
						"value": "alidns"
					},
					{
						"name": "All Resolvers",
						"value": "all"
					},
					{
						"name": "CleanBrowsing",
						"value": "cleanbrowsing"
					},
					{
						"name": "Cloudflare (1.1.1.1)",
						"value": "cloudflare"
					},
					{
						"name": "Comodo Secure DNS",
						"value": "comodo"
					},
					{
						"name": "Control D",
						"value": "controld"
					},
					{
						"name": "DNS.SB",
						"value": "dnssb"
					},
					{
						"name": "DNS4EU",
						"value": "dns4eu"
					},
					{
						"name": "DNSPod",
						"value": "dnspod"
					},
					{
						"name": "Google (8.8.8.8)",
						"value": "google"
					},
					{
						"name": "Hurricane Electric",
						"value": "he"
					},
					{
						"name": "NextDNS",
						"value": "nextdns"
					},
					{
						"name": "OpenDNS",
						"value": "opendns"
					},
					{
						"name": "Quad9 (9.9.9.9)",
						"value": "quad9"
					},
					{
						"name": "Yandex DNS",
						"value": "yandex"
					}
				],
				"default": [],
				"description": "Caches to compare with the authoritative answer. Public resolver keys, or [\"all\"]. Leave out for the popular four.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.resolvers",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Type",
				"name": "type",
				"type": "options",
				"options": [
					{
						"name": "A",
						"value": "A"
					},
					{
						"name": "AAAA",
						"value": "AAAA"
					},
					{
						"name": "CAA",
						"value": "CAA"
					},
					{
						"name": "CNAME",
						"value": "CNAME"
					},
					{
						"name": "DNSKEY",
						"value": "DNSKEY"
					},
					{
						"name": "DS",
						"value": "DS"
					},
					{
						"name": "HTTPS",
						"value": "HTTPS"
					},
					{
						"name": "MX",
						"value": "MX"
					},
					{
						"name": "NS",
						"value": "NS"
					},
					{
						"name": "PTR",
						"value": "PTR"
					},
					{
						"name": "SOA",
						"value": "SOA"
					},
					{
						"name": "SRV",
						"value": "SRV"
					},
					{
						"name": "TXT",
						"value": "TXT"
					}
				],
				"default": "A",
				"description": "The record type",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.type"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"subdomains"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"zone-format"
				]
			}
		},
		"type": "string",
		"typeOptions": {
			"rows": 5
		},
		"default": "",
		"placeholder": "$ORIGIN example.com. $TTL 3600 @ IN SOA ns1.example.com. hostmaster.example.com.",
		"description": "Raw BIND or Azure DNS zone file text. Provide either text or file.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text",
				"value": "={{$value || undefined}}"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"zone-format"
				]
			}
		},
		"options": [
			{
				"displayName": "Base64 File",
				"name": "file",
				"type": "string",
				"default": "",
				"description": "Base64-encoded BIND or Azure DNS zone file (.zone, .txt, .db, .dns, .bind, .gz, or .zip, max 1 MB binary / 1 MB uncompressed). Provide either file or text.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.file",
						"value": "={{$value || undefined}}"
					}
				}
			},
			{
				"displayName": "Domain",
				"name": "domain",
				"type": "string",
				"default": "",
				"placeholder": "example.com",
				"description": "The zone's origin, when the file has no $ORIGIN line",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.domain",
						"value": "={{$value || undefined}}"
					}
				}
			},
			{
				"displayName": "Filename",
				"name": "filename",
				"type": "string",
				"default": "",
				"description": "Optional original filename (for example example.com.zone or example.com.zone.gz)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.filename",
						"value": "={{$value || undefined}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"list-probes"
				]
			}
		},
		"options": [
			{
				"displayName": "Features",
				"name": "features",
				"type": "string",
				"default": "",
				"placeholder": "http-h3-quic, ipv6",
				"description": "Optional comma-separated feature filter (for example http-h3-quic, ipv6, http-tls-details, raw-icmp). Returns only locations supporting every requested feature.",
				"routing": {
					"send": {
						"type": "query",
						"property": "features",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).join(\",\") || undefined) : ($value ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean).join(\",\") || undefined : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-lookup"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-lookup"
				]
			}
		},
		"options": [
			{
				"displayName": "Compare Against Resolver",
				"name": "compare",
				"type": "options",
				"options": [
					{
						"name": "114DNS",
						"value": "114dns"
					},
					{
						"name": "AdGuard DNS",
						"value": "adguard"
					},
					{
						"name": "AliDNS",
						"value": "alidns"
					},
					{
						"name": "Authoritative Nameserver",
						"value": "authoritative"
					},
					{
						"name": "CleanBrowsing",
						"value": "cleanbrowsing"
					},
					{
						"name": "Cloudflare (1.1.1.1)",
						"value": "cloudflare"
					},
					{
						"name": "Comodo Secure DNS",
						"value": "comodo"
					},
					{
						"name": "Control D",
						"value": "controld"
					},
					{
						"name": "DNS.SB",
						"value": "dnssb"
					},
					{
						"name": "DNS4EU",
						"value": "dns4eu"
					},
					{
						"name": "DNSPod",
						"value": "dnspod"
					},
					{
						"name": "Google (8.8.8.8)",
						"value": "google"
					},
					{
						"name": "Hurricane Electric",
						"value": "he"
					},
					{
						"name": "NextDNS",
						"value": "nextdns"
					},
					{
						"name": "OpenDNS",
						"value": "opendns"
					},
					{
						"name": "Quad9 (9.9.9.9)",
						"value": "quad9"
					},
					{
						"name": "Yandex DNS",
						"value": "yandex"
					}
				],
				"default": "authoritative",
				"description": "A second resolver to ask at the same time, so the answers can be compared side by side",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.compare"
					}
				}
			},
			{
				"displayName": "Record Types",
				"name": "types",
				"type": "multiOptions",
				"options": [
					{
						"name": "A",
						"value": "A"
					},
					{
						"name": "AAAA",
						"value": "AAAA"
					},
					{
						"name": "CAA",
						"value": "CAA"
					},
					{
						"name": "CNAME",
						"value": "CNAME"
					},
					{
						"name": "DNSKEY",
						"value": "DNSKEY"
					},
					{
						"name": "DS",
						"value": "DS"
					},
					{
						"name": "MX",
						"value": "MX"
					},
					{
						"name": "NS",
						"value": "NS"
					},
					{
						"name": "SOA",
						"value": "SOA"
					},
					{
						"name": "TXT",
						"value": "TXT"
					}
				],
				"default": [],
				"description": "Record types to look up. Leave out for all of them.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.types",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Request DNSSEC Records",
				"name": "dnssec",
				"type": "boolean",
				"default": false,
				"description": "Whether to ask for DNSSEC signatures too (the DO bit)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.dnssec"
					}
				}
			},
			{
				"displayName": "Resolver",
				"name": "resolver",
				"type": "options",
				"options": [
					{
						"name": "114DNS",
						"value": "114dns"
					},
					{
						"name": "AdGuard DNS",
						"value": "adguard"
					},
					{
						"name": "AliDNS",
						"value": "alidns"
					},
					{
						"name": "Authoritative Nameserver",
						"value": "authoritative"
					},
					{
						"name": "CleanBrowsing",
						"value": "cleanbrowsing"
					},
					{
						"name": "Cloudflare (1.1.1.1)",
						"value": "cloudflare"
					},
					{
						"name": "Comodo Secure DNS",
						"value": "comodo"
					},
					{
						"name": "Control D",
						"value": "controld"
					},
					{
						"name": "DNS.SB",
						"value": "dnssb"
					},
					{
						"name": "DNS4EU",
						"value": "dns4eu"
					},
					{
						"name": "DNSPod",
						"value": "dnspod"
					},
					{
						"name": "Google (8.8.8.8)",
						"value": "google"
					},
					{
						"name": "Hurricane Electric",
						"value": "he"
					},
					{
						"name": "NextDNS",
						"value": "nextdns"
					},
					{
						"name": "OpenDNS",
						"value": "opendns"
					},
					{
						"name": "Quad9 (9.9.9.9)",
						"value": "quad9"
					},
					{
						"name": "Yandex DNS",
						"value": "yandex"
					}
				],
				"default": "cloudflare",
				"description": "Which resolver to ask: a public resolver key, or \"authoritative\" for the domain's own nameserver. Leave out for our default.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.resolver"
					}
				}
			}
		]
	},
	{
		"displayName": "IP Address",
		"name": "ip",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"reverse-dns"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "8.8.8.8",
		"description": "An IPv4 or IPv6 address",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.ip"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-record"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-record"
				]
			}
		},
		"options": [
			{
				"displayName": "Request DNSSEC Records",
				"name": "dnssec",
				"type": "boolean",
				"default": false,
				"description": "Whether to ask for DNSSEC signatures too (the DO bit)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.dnssec"
					}
				}
			},
			{
				"displayName": "Resolver",
				"name": "resolver",
				"type": "options",
				"options": [
					{
						"name": "114DNS",
						"value": "114dns"
					},
					{
						"name": "AdGuard DNS",
						"value": "adguard"
					},
					{
						"name": "AliDNS",
						"value": "alidns"
					},
					{
						"name": "Authoritative Nameserver",
						"value": "authoritative"
					},
					{
						"name": "CleanBrowsing",
						"value": "cleanbrowsing"
					},
					{
						"name": "Cloudflare (1.1.1.1)",
						"value": "cloudflare"
					},
					{
						"name": "Comodo Secure DNS",
						"value": "comodo"
					},
					{
						"name": "Control D",
						"value": "controld"
					},
					{
						"name": "DNS.SB",
						"value": "dnssb"
					},
					{
						"name": "DNS4EU",
						"value": "dns4eu"
					},
					{
						"name": "DNSPod",
						"value": "dnspod"
					},
					{
						"name": "Google (8.8.8.8)",
						"value": "google"
					},
					{
						"name": "Hurricane Electric",
						"value": "he"
					},
					{
						"name": "NextDNS",
						"value": "nextdns"
					},
					{
						"name": "OpenDNS",
						"value": "opendns"
					},
					{
						"name": "Quad9 (9.9.9.9)",
						"value": "quad9"
					},
					{
						"name": "Yandex DNS",
						"value": "yandex"
					}
				],
				"default": "cloudflare",
				"description": "Which resolver to ask: a public resolver key, or \"authoritative\". Leave out for our default.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.resolver"
					}
				}
			},
			{
				"displayName": "Type",
				"name": "type",
				"type": "options",
				"options": [
					{
						"name": "A",
						"value": "A"
					},
					{
						"name": "AAAA",
						"value": "AAAA"
					},
					{
						"name": "CAA",
						"value": "CAA"
					},
					{
						"name": "CNAME",
						"value": "CNAME"
					},
					{
						"name": "DNSKEY",
						"value": "DNSKEY"
					},
					{
						"name": "DS",
						"value": "DS"
					},
					{
						"name": "HTTPS",
						"value": "HTTPS"
					},
					{
						"name": "MX",
						"value": "MX"
					},
					{
						"name": "NS",
						"value": "NS"
					},
					{
						"name": "PTR",
						"value": "PTR"
					},
					{
						"name": "SOA",
						"value": "SOA"
					},
					{
						"name": "SRV",
						"value": "SRV"
					},
					{
						"name": "TXT",
						"value": "TXT"
					}
				],
				"default": "A",
				"description": "The record type",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.type"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"zone-precheck"
				]
			}
		},
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "The domain to pre-check. Optional when a zone file containing a $ORIGIN directive is supplied.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain",
				"value": "={{$value || undefined}}"
			}
		}
	},
	{
		"displayName": "Nameserver",
		"name": "ns",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"zone-precheck"
				]
			}
		},
		"type": "string",
		"default": "",
		"placeholder": "ns1.newhost.com,ns2.newhost.com",
		"description": "The new/planned nameservers, comma-separated (up to 8 hostnames or IPs). Leave out to check the current authoritative nameservers.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.ns",
				"value": "={{$value || undefined}}"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"zone-precheck"
				]
			}
		},
		"options": [
			{
				"displayName": "Base64 File",
				"name": "file",
				"type": "string",
				"default": "",
				"description": "Optional base64-encoded BIND or Azure DNS zone file (.zone, .txt, .db, .dns, .bind, .gz, or .zip, max 1 MB). Takes precedence over text.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.file",
						"value": "={{$value || undefined}}"
					}
				}
			},
			{
				"displayName": "Filename",
				"name": "filename",
				"type": "string",
				"default": "",
				"description": "Optional original filename for the uploaded zone file (for example example.com.zone or example.com.zone.gz)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.filename",
						"value": "={{$value || undefined}}"
					}
				}
			},
			{
				"displayName": "Text",
				"name": "text",
				"type": "string",
				"typeOptions": {
					"rows": 5
				},
				"default": "",
				"description": "Optional raw BIND or Azure DNS zone file text so subdomains, DKIM selectors, DMARC, SRV, and custom records are checked alongside apex records",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.text",
						"value": "={{$value || undefined}}"
					}
				}
			},
			{
				"displayName": "Zone File Role",
				"name": "zoneRole",
				"type": "options",
				"options": [
					{
						"name": "Current State (Export Drift + Migration)",
						"value": "current"
					},
					{
						"name": "Expected State (Servers Match File)",
						"value": "expected"
					},
					{
						"name": "Target State (Preview Diff + Verify Staging)",
						"value": "target"
					}
				],
				"default": "expected",
				"description": "What an uploaded or pasted zone file represents: expected (servers must match this file), current (export of your current host used as the full record inventory against live DNS and new NS), or target (planned zone to preview changes vs live DNS and verify new NS if provided). Ignored when no zone file is supplied.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.zoneRole"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-speed"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dns-speed"
				]
			}
		},
		"options": [
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getProbeRegions"
				},
				"default": [],
				"description": "Choose from the list, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Resolvers",
				"name": "resolvers",
				"type": "multiOptions",
				"options": [
					{
						"name": "114DNS",
						"value": "114dns"
					},
					{
						"name": "AdGuard DNS",
						"value": "adguard"
					},
					{
						"name": "AliDNS",
						"value": "alidns"
					},
					{
						"name": "All Resolvers",
						"value": "all"
					},
					{
						"name": "CleanBrowsing",
						"value": "cleanbrowsing"
					},
					{
						"name": "Cloudflare (1.1.1.1)",
						"value": "cloudflare"
					},
					{
						"name": "Comodo Secure DNS",
						"value": "comodo"
					},
					{
						"name": "Control D",
						"value": "controld"
					},
					{
						"name": "DNS.SB",
						"value": "dnssb"
					},
					{
						"name": "DNS4EU",
						"value": "dns4eu"
					},
					{
						"name": "DNSPod",
						"value": "dnspod"
					},
					{
						"name": "Google (8.8.8.8)",
						"value": "google"
					},
					{
						"name": "Hurricane Electric",
						"value": "he"
					},
					{
						"name": "NextDNS",
						"value": "nextdns"
					},
					{
						"name": "OpenDNS",
						"value": "opendns"
					},
					{
						"name": "Quad9 (9.9.9.9)",
						"value": "quad9"
					},
					{
						"name": "Yandex DNS",
						"value": "yandex"
					}
				],
				"default": [],
				"description": "Resolvers to time. Public resolver keys, or [\"all\"]. Leave out for the popular four.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.resolvers",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"dns"
				],
				"operation": [
					"dnssec"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Input Mode",
		"name": "dmarcInputMode",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"dmarc-reports"
				]
			}
		},
		"options": [
			{
				"name": "Base64 File String",
				"value": "base64",
				"description": "Pass a base64-encoded .xml, .gz, .xml.gz, or .zip report string"
			},
			{
				"name": "Binary File (.xml, .gz, .zip)",
				"value": "binary",
				"description": "Read an attached DMARC report directly from a binary field (such as Gmail or IMAP)"
			},
			{
				"name": "Raw XML Text",
				"value": "text",
				"description": "Paste or pass uncompressed RFC 7489 DMARC XML text"
			}
		],
		"default": "binary",
		"description": "How the DMARC aggregate report is provided"
	},
	{
		"displayName": "Input Binary Field",
		"name": "binaryPropertyName",
		"type": "string",
		"required": true,
		"default": "data",
		"placeholder": "attachment_0",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"dmarc-reports"
				],
				"dmarcInputMode": [
					"binary"
				]
			}
		},
		"description": "Name of the binary property containing the .xml, .gz, .xml.gz, or .zip DMARC attachment (max 1 MB)"
	},
	{
		"displayName": "DMARC XML",
		"name": "text",
		"type": "string",
		"required": true,
		"typeOptions": {
			"rows": 6
		},
		"default": "",
		"placeholder": "<?xml version=\"1.0\"?><feedback>...</feedback>",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"dmarc-reports"
				],
				"dmarcInputMode": [
					"text"
				]
			}
		},
		"description": "Uncompressed RFC 7489 DMARC aggregate report XML starting with <feedback>"
	},
	{
		"displayName": "Base64 File",
		"name": "file",
		"type": "string",
		"required": true,
		"typeOptions": {
			"rows": 4
		},
		"default": "",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"dmarc-reports"
				],
				"dmarcInputMode": [
					"base64"
				]
			}
		},
		"description": "Base64-encoded .xml, .gz, .xml.gz, or .zip DMARC report file (max 1 MB)"
	},
	{
		"displayName": "Filename",
		"name": "filename",
		"type": "string",
		"default": "",
		"placeholder": "google.com!example.com!1700000000!1700086400.xml.gz",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"dmarc-reports"
				],
				"dmarcInputMode": [
					"base64"
				]
			}
		},
		"description": "Optional original filename for display metadata"
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-headers"
				]
			}
		},
		"required": true,
		"type": "string",
		"typeOptions": {
			"rows": 5
		},
		"default": "",
		"placeholder": "Received: from mail.example.com (mail.example.com [192.0.2.10]) Authentication-R",
		"description": "The full headers of one email, as pasted from \"Show original\"",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Input Mode",
		"name": "tlsRptInputMode",
		"type": "options",
		"noDataExpression": true,
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"tls-rpt-reports"
				]
			}
		},
		"options": [
			{
				"name": "Base64 File String",
				"value": "base64",
				"description": "Pass a base64-encoded .json, .json.gz, .gz, or .zip report string"
			},
			{
				"name": "Binary File (.json, .gz, .zip)",
				"value": "binary",
				"description": "Read an attached SMTP TLS-RPT report directly from a binary field (such as Gmail or IMAP)"
			},
			{
				"name": "Raw JSON Text",
				"value": "text",
				"description": "Paste or pass uncompressed RFC 8460 TLS-RPT JSON text"
			}
		],
		"default": "binary",
		"description": "How the SMTP TLS-RPT aggregate report is provided"
	},
	{
		"displayName": "Input Binary Field",
		"name": "binaryPropertyName",
		"type": "string",
		"required": true,
		"default": "data",
		"placeholder": "attachment_0",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"tls-rpt-reports"
				],
				"tlsRptInputMode": [
					"binary"
				]
			}
		},
		"description": "Name of the binary property containing the .json, .json.gz, .gz, or .zip TLS-RPT attachment (max 1 MB)"
	},
	{
		"displayName": "TLS-RPT JSON",
		"name": "text",
		"type": "string",
		"required": true,
		"typeOptions": {
			"rows": 6
		},
		"default": "",
		"placeholder": "{\"organization-name\":\"Google Inc.\",\"policies\":[...]}",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"tls-rpt-reports"
				],
				"tlsRptInputMode": [
					"text"
				]
			}
		},
		"description": "Uncompressed RFC 8460 SMTP TLS-RPT aggregate report JSON"
	},
	{
		"displayName": "Base64 File",
		"name": "file",
		"type": "string",
		"required": true,
		"typeOptions": {
			"rows": 4
		},
		"default": "",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"tls-rpt-reports"
				],
				"tlsRptInputMode": [
					"base64"
				]
			}
		},
		"description": "Base64-encoded .json, .json.gz, .gz, or .zip TLS-RPT report file (max 1 MB)"
	},
	{
		"displayName": "Filename",
		"name": "filename",
		"type": "string",
		"default": "",
		"placeholder": "google.com!example.com!1700000000!1700086400.json.gz",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"tls-rpt-reports"
				],
				"tlsRptInputMode": [
					"base64"
				]
			}
		},
		"description": "Optional original filename for display metadata"
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"bimi"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Target",
		"name": "target",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"blacklist"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain (its mail servers and website are checked) or an IP address",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.target"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"bulk-sender"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"bulk-sender"
				]
			}
		},
		"options": [
			{
				"displayName": "DKIM Selector",
				"name": "selector",
				"type": "string",
				"default": "",
				"placeholder": "google",
				"description": "DKIM selector(s), comma-separated. Leave out to try the common ones.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.selector",
						"value": "={{$value || undefined}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"dane"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Target",
		"name": "target",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"disposable-email"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "mailinator.com",
		"description": "An email address (such as user@example.com) or a domain name (such as gzxmail1226.fa.fyi). When an email address is supplied, the local part before @ is stripped immediately and never stored or logged.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.target"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"disposable-email"
				]
			}
		},
		"options": [
			{
				"displayName": "CheckMx",
				"name": "checkMx",
				"type": "boolean",
				"default": true,
				"description": "Whether to resolve live MX records (and A/AAAA fallback) to detect custom-domain burner MX hosts, Null MX (RFC 7505), and NXDOMAIN. Set false for instant domain-list-only screening.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.checkMx"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"dkim"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"dkim"
				]
			}
		},
		"options": [
			{
				"displayName": "DKIM Selector",
				"name": "selector",
				"type": "string",
				"default": "",
				"placeholder": "google",
				"description": "DKIM selector(s), comma-separated. Leave out to try the common ones.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.selector",
						"value": "={{$value || undefined}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"dmarc"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"mta-sts"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"spf"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"tls-rpt"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Type",
		"name": "type",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				]
			}
		},
		"required": true,
		"type": "options",
		"options": [
			{
				"name": "BIMI",
				"value": "bimi"
			},
			{
				"name": "DKIM",
				"value": "dkim"
			},
			{
				"name": "DMARC",
				"value": "dmarc"
			},
			{
				"name": "MTA-STS",
				"value": "mta-sts"
			},
			{
				"name": "SPF",
				"value": "spf"
			}
		],
		"default": "spf",
		"description": "Which email authentication DNS record to build",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.type"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				]
			}
		},
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "The domain the record is for. Leave out for example.com.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain",
				"value": "={{$value || undefined}}"
			}
		}
	},
	{
		"displayName": "Private keys are never generated on middle.network servers. Paste an existing public key to format the TXT record, or leave Public Key blank for OpenSSL instructions. For local browser key generation, use <a href=\"https://middle.network/email-authentication/spf-dmarc-generator/\" target=\"_blank\">middle.network</a>.",
		"name": "dkimKeyNotice",
		"type": "notice",
		"default": "",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"dkim"
				]
			}
		}
	},
	{
		"displayName": "Authorised Senders",
		"name": "senders",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"spf"
				]
			}
		},
		"type": "string",
		"default": "",
		"placeholder": "include:_spf.google.com, ip4:192.0.2.10",
		"description": "SPF: authorised senders (include:_spf.google.com, ip4:192.0.2.1, mx, a, or a bare domain). Comma-separated list.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.senders",
				"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
			}
		}
	},
	{
		"displayName": "SPF All Policy",
		"name": "spfPolicy",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"spf"
				]
			}
		},
		"type": "options",
		"options": [
			{
				"name": "Hard Fail (-all)",
				"value": "-all"
			},
			{
				"name": "Neutral (?all)",
				"value": "?all"
			},
			{
				"name": "Pass All (+all, unsafe)",
				"value": "+all"
			},
			{
				"name": "Soft Fail (~all)",
				"value": "~all"
			}
		],
		"default": "-all",
		"description": "SPF: all-mechanism qualifier (-all hard fail, ~all soft fail, ?all neutral, +all pass)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.spfPolicy"
			}
		}
	},
	{
		"displayName": "Domain Policy (p=)",
		"name": "policy",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"dmarc"
				]
			}
		},
		"type": "options",
		"options": [
			{
				"name": "None",
				"value": "none"
			},
			{
				"name": "Quarantine",
				"value": "quarantine"
			},
			{
				"name": "Reject",
				"value": "reject"
			}
		],
		"default": "none",
		"description": "DMARC: policy for messages failing authentication (p=)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.policy"
			}
		}
	},
	{
		"displayName": "Aggregate Reports (rua=)",
		"name": "rua",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"dmarc"
				]
			}
		},
		"type": "string",
		"default": "",
		"description": "DMARC: aggregate report recipient email or mailto: URI (rua=)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.rua",
				"value": "={{$value || undefined}}"
			}
		}
	},
	{
		"displayName": "DKIM Selector",
		"name": "selector",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"dkim"
				]
			}
		},
		"type": "string",
		"default": "",
		"description": "DKIM: selector name (for example s1 or mail2026). Defaults to mn1.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.selector",
				"value": "={{$value || undefined}}"
			}
		}
	},
	{
		"displayName": "DKIM Algorithm (k=)",
		"name": "keyType",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"dkim"
				]
			}
		},
		"type": "options",
		"options": [
			{
				"name": "Ed25519",
				"value": "ed25519"
			},
			{
				"name": "RSA",
				"value": "rsa"
			}
		],
		"default": "rsa",
		"description": "DKIM: key algorithm (k=)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.keyType"
			}
		}
	},
	{
		"displayName": "Public Key (PEM or Base64)",
		"name": "publicKey",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"dkim"
				]
			}
		},
		"type": "string",
		"typeOptions": {
			"rows": 5
		},
		"default": "",
		"description": "DKIM: optional public key (PEM SPKI or base64) to format into v=DKIM1; k=...; p=... Never send a private key.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.publicKey",
				"value": "={{$value || undefined}}"
			}
		}
	},
	{
		"displayName": "SVG Logo URL (l=)",
		"name": "logoUrl",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"bimi"
				]
			}
		},
		"type": "string",
		"default": "",
		"description": "BIMI: HTTPS URL to your SVG Tiny PS logo (l=)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.logoUrl",
				"value": "={{$value || undefined}}"
			}
		}
	},
	{
		"displayName": "VMC / CMC Certificate URL (a=)",
		"name": "vmcUrl",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"bimi"
				]
			}
		},
		"type": "string",
		"default": "",
		"description": "BIMI: optional HTTPS URL to your VMC or CMC PEM certificate (a=)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.vmcUrl",
				"value": "={{$value || undefined}}"
			}
		}
	},
	{
		"displayName": "Authorised MX Hosts",
		"name": "mxHosts",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"mta-sts"
				]
			}
		},
		"type": "string",
		"default": "",
		"placeholder": "*.mail.protection.outlook.com, aspmx.l.google.com",
		"description": "MTA-STS: authorised MX hostnames or wildcards (for example *.mail.protection.outlook.com). Leave out to read live MX records. Comma-separated list.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.mxHosts",
				"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
			}
		}
	},
	{
		"displayName": "MTA-STS Mode",
		"name": "stsMode",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"mta-sts"
				]
			}
		},
		"type": "options",
		"options": [
			{
				"name": "Enforce",
				"value": "enforce"
			},
			{
				"name": "None",
				"value": "none"
			},
			{
				"name": "Testing",
				"value": "testing"
			}
		],
		"default": "testing",
		"description": "MTA-STS: policy mode (start with testing, then move to enforce)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.stsMode"
			}
		}
	},
	{
		"displayName": "MTA-STS Max Age (Seconds)",
		"name": "stsMaxAge",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"mta-sts"
				]
			}
		},
		"type": "number",
		"default": 86400,
		"typeOptions": {
			"minValue": 86400,
			"maxValue": 31557600
		},
		"description": "MTA-STS: policy cache lifetime in seconds (86400 to 31557600)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.stsMaxAge"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"dmarc"
				]
			}
		},
		"options": [
			{
				"displayName": "DKIM Alignment (adkim=)",
				"name": "adkim",
				"type": "options",
				"options": [
					{
						"name": "Relaxed (r)",
						"value": "r"
					},
					{
						"name": "Strict (s)",
						"value": "s"
					}
				],
				"default": "r",
				"description": "DMARC: DKIM alignment mode: r (relaxed) or s (strict)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.adkim"
					}
				}
			},
			{
				"displayName": "Failure Options (fo=)",
				"name": "fo",
				"type": "options",
				"options": [
					{
						"name": "All Mechanisms Failed (0)",
						"value": "0"
					},
					{
						"name": "Any Mechanism Failed (1)",
						"value": "1"
					},
					{
						"name": "DKIM Failed (d)",
						"value": "d"
					},
					{
						"name": "SPF Failed (s)",
						"value": "s"
					}
				],
				"default": "0",
				"description": "DMARC: failure reporting trigger (fo=)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.fo"
					}
				}
			},
			{
				"displayName": "Forensic Reports (ruf=)",
				"name": "ruf",
				"type": "string",
				"default": "",
				"description": "DMARC: optional forensic/failure report email or mailto: URI (ruf=)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ruf",
						"value": "={{$value || undefined}}"
					}
				}
			},
			{
				"displayName": "Percentage (pct=)",
				"name": "pct",
				"type": "number",
				"default": 100,
				"typeOptions": {
					"minValue": 0,
					"maxValue": 100
				},
				"description": "DMARC: percentage of failing messages to apply the policy to (pct=, 0 to 100)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.pct"
					}
				}
			},
			{
				"displayName": "SPF Alignment (aspf=)",
				"name": "aspf",
				"type": "options",
				"options": [
					{
						"name": "Relaxed (r)",
						"value": "r"
					},
					{
						"name": "Strict (s)",
						"value": "s"
					}
				],
				"default": "r",
				"description": "DMARC: SPF alignment mode: r (relaxed) or s (strict)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.aspf"
					}
				}
			},
			{
				"displayName": "Subdomain Policy (sp=)",
				"name": "subdomainPolicy",
				"type": "options",
				"options": [
					{
						"name": "None",
						"value": "none"
					},
					{
						"name": "Quarantine",
						"value": "quarantine"
					},
					{
						"name": "Reject",
						"value": "reject"
					}
				],
				"default": "none",
				"description": "DMARC: optional policy override for subdomains (sp=)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.subdomainPolicy"
					}
				}
			},
			{
				"displayName": "Text",
				"name": "text",
				"type": "string",
				"typeOptions": {
					"rows": 5
				},
				"default": "",
				"description": "Optional shorthand settings text (legacy/quick mode): spf senders and policy, or semicolon/newline key=value pairs. Structured fields above take precedence when provided.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.text",
						"value": "={{$value || undefined}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-generators"
				],
				"type": [
					"spf",
					"dkim",
					"bimi",
					"mta-sts"
				]
			}
		},
		"options": [
			{
				"displayName": "Text",
				"name": "text",
				"type": "string",
				"typeOptions": {
					"rows": 5
				},
				"default": "",
				"description": "Optional shorthand settings text (legacy/quick mode): spf senders and policy, or semicolon/newline key=value pairs. Structured fields above take precedence when provided.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.text",
						"value": "={{$value || undefined}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-score"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"email-score"
				]
			}
		},
		"options": [
			{
				"displayName": "DKIM Selector",
				"name": "selector",
				"type": "string",
				"default": "",
				"placeholder": "google",
				"description": "DKIM selector(s), comma-separated. Leave out to try the common ones.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.selector",
						"value": "={{$value || undefined}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"mx"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"smtp"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain (its first MX host is tested) or a mail server's host name",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"email"
				],
				"operation": [
					"smtp"
				]
			}
		},
		"options": [
			{
				"displayName": "Port",
				"name": "port",
				"type": "options",
				"options": [
					{
						"name": "Port 25",
						"value": 25
					},
					{
						"name": "Port 465",
						"value": 465
					},
					{
						"name": "Port 587",
						"value": 587
					},
					{
						"name": "Port 2525",
						"value": 2525
					}
				],
				"default": 25,
				"description": "One port to test. Leave out for 25, 587 and 465.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.port"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"domain-age"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"domain-available"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Target",
		"name": "target",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"port-check"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A host name or an IPv4 or IPv6 address",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.target"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"port-check"
				]
			}
		},
		"options": [
			{
				"displayName": "IP Address Family",
				"name": "ipVersion",
				"type": "options",
				"options": [
					{
						"name": "Auto-Detect",
						"value": "auto"
					},
					{
						"name": "IPv4 Only (A)",
						"value": "ipv4"
					},
					{
						"name": "IPv6 Only (AAAA)",
						"value": "ipv6"
					}
				],
				"default": "auto",
				"description": "IP address family to test over: auto (default: IPv4 with IPv6 fallback), ipv4 (A records only), or ipv6 (AAAA records only, routed through IPv6-capable probes)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ipVersion"
					}
				}
			},
			{
				"displayName": "Ports",
				"name": "ports",
				"type": "string",
				"default": "80,443",
				"placeholder": "80,443",
				"description": "Up to 10 ports, comma-separated. Port 445 (SMB) is blocked outbound.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ports",
						"value": "={{$value || undefined}}"
					}
				}
			},
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getProbeRegions"
				},
				"default": [],
				"description": "Choose from the list, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Target",
		"name": "target",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"asn"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "AS13335",
		"description": "An AS number (AS13335), an IP, a prefix (1.1.1.0/24) or a domain",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.target"
			}
		}
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"bulk-ip"
				]
			}
		},
		"required": true,
		"type": "string",
		"typeOptions": {
			"rows": 5
		},
		"default": "",
		"description": "IP addresses, one per line, or any text that contains them (first 20,000 characters scanned; up to 50 distinct IPs looked up)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"whois"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "IP Address",
		"name": "ip",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"geoip"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "8.8.8.8",
		"description": "An IPv4 or IPv6 address",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.ip"
			}
		}
	},
	{
		"displayName": "IP Address",
		"name": "ip",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"whois-ip"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "8.8.8.8",
		"description": "An IPv4 or IPv6 address, or a domain name (resolved via A, or AAAA if no A record exists)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.ip"
			}
		}
	},
	{
		"displayName": "AS Number",
		"name": "asn",
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "AS13335",
		"description": "AS number to check, with or without the AS prefix (for example AS13335 or 13335)",
		"routing": {
			"send": {
				"type": "query",
				"property": "asn"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"asn-parts"
				]
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"asn-parts"
				]
			}
		},
		"options": [
			{
				"displayName": "Parts",
				"name": "parts",
				"type": "multiOptions",
				"options": [
					{
						"name": "History",
						"value": "history"
					},
					{
						"name": "Visibility",
						"value": "visibility"
					}
				],
				"default": [],
				"description": "Which cached parts to check. Leave empty to check both history and visibility.",
				"routing": {
					"send": {
						"type": "query",
						"property": "parts",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).join(\",\") || undefined) : ($value ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean).join(\",\") || undefined : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "Domain name to audit (for example example.com)",
		"routing": {
			"send": {
				"type": "query",
				"property": "domain"
			}
		},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"health-check"
				]
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"health-check"
				]
			}
		},
		"options": [
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getProbeRegions"
				},
				"default": [],
				"description": "Choose from the list, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "query",
						"property": "regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).join(\",\") || undefined) : ($value ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean).join(\",\") || undefined : undefined)}}"
					}
				}
			},
			{
				"displayName": "Sections",
				"name": "sections",
				"type": "multiOptions",
				"options": [
					{
						"name": "DNS",
						"value": "dns"
					},
					{
						"name": "Email",
						"value": "email"
					},
					{
						"name": "Network",
						"value": "network"
					},
					{
						"name": "Ownership",
						"value": "ownership"
					},
					{
						"name": "TLS",
						"value": "tls"
					},
					{
						"name": "Web",
						"value": "web"
					}
				],
				"default": [],
				"description": "Only run selected sections. Leave empty for the full check.",
				"routing": {
					"send": {
						"type": "query",
						"property": "sections",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).join(\",\") || undefined) : ($value ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean).join(\",\") || undefined : undefined)}}"
					}
				}
			},
			{
				"displayName": "Time Zone",
				"name": "tz",
				"type": "string",
				"default": "",
				"placeholder": "Europe/London",
				"description": "Optional IANA time zone used to choose nearest default probes when Regions is empty",
				"routing": {
					"send": {
						"type": "query",
						"property": "tz",
						"value": "={{$value || undefined}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"domain-report"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"domain-report"
				]
			}
		},
		"options": [
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getProbeRegions"
				},
				"default": [],
				"description": "Choose from the list, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Report Sections",
				"name": "parts",
				"type": "multiOptions",
				"options": [
					{
						"name": "DNS",
						"value": "dns"
					},
					{
						"name": "Email",
						"value": "email"
					},
					{
						"name": "Network",
						"value": "network"
					},
					{
						"name": "Registration",
						"value": "registration"
					},
					{
						"name": "Web",
						"value": "web"
					}
				],
				"default": [],
				"description": "Only these parts. Leave out for all of them.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.parts",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Target",
		"name": "target",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"ping"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A host name or an IPv4 or IPv6 address",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.target"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"ping"
				]
			}
		},
		"options": [
			{
				"displayName": "IP Address Family",
				"name": "ipVersion",
				"type": "options",
				"options": [
					{
						"name": "Auto-Detect",
						"value": "auto"
					},
					{
						"name": "IPv4 Only (A)",
						"value": "ipv4"
					},
					{
						"name": "IPv6 Only (AAAA)",
						"value": "ipv6"
					}
				],
				"default": "auto",
				"description": "IP address family to test over: auto (default: IPv4 with IPv6 fallback), ipv4 (A records only), or ipv6 (AAAA records only, routed through IPv6-capable probes)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ipVersion"
					}
				}
			},
			{
				"displayName": "Packet Count",
				"name": "count",
				"type": "number",
				"default": 4,
				"typeOptions": {
					"minValue": 1,
					"maxValue": 20
				},
				"description": "Packets to send from each location",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.count"
					}
				}
			},
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getVmProbeRegions"
				},
				"default": [],
				"description": "Choose from available VM probe locations, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Target",
		"name": "target",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"mtr"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A host name or an IPv4 or IPv6 address",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.target"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"mtr"
				]
			}
		},
		"options": [
			{
				"displayName": "IP Address Family",
				"name": "ipVersion",
				"type": "options",
				"options": [
					{
						"name": "Auto-Detect",
						"value": "auto"
					},
					{
						"name": "IPv4 Only (A)",
						"value": "ipv4"
					},
					{
						"name": "IPv6 Only (AAAA)",
						"value": "ipv6"
					}
				],
				"default": "auto",
				"description": "IP address family to test over: auto (default: IPv4 with IPv6 fallback), ipv4 (A records only), or ipv6 (AAAA records only, routed through IPv6-capable probes)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ipVersion"
					}
				}
			},
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getVmProbeRegions"
				},
				"default": [],
				"description": "Choose from available VM probe locations, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Target",
		"name": "target",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"tcp-ping"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A host name or an IPv4 or IPv6 address",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.target"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"tcp-ping"
				]
			}
		},
		"options": [
			{
				"displayName": "IP Address Family",
				"name": "ipVersion",
				"type": "options",
				"options": [
					{
						"name": "Auto-Detect",
						"value": "auto"
					},
					{
						"name": "IPv4 Only (A)",
						"value": "ipv4"
					},
					{
						"name": "IPv6 Only (AAAA)",
						"value": "ipv6"
					}
				],
				"default": "auto",
				"description": "IP address family to test over: auto (default: IPv4 with IPv6 fallback), ipv4 (A records only), or ipv6 (AAAA records only, routed through IPv6-capable probes)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ipVersion"
					}
				}
			},
			{
				"displayName": "Packet Count",
				"name": "count",
				"type": "number",
				"default": 4,
				"typeOptions": {
					"minValue": 1,
					"maxValue": 10
				},
				"description": "Connection attempts from each location",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.count"
					}
				}
			},
			{
				"displayName": "Port",
				"name": "port",
				"type": "number",
				"default": 443,
				"typeOptions": {
					"minValue": 1,
					"maxValue": 65535
				},
				"description": "TCP port. Port 445 (SMB) is blocked outbound.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.port"
					}
				}
			},
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getProbeRegions"
				},
				"default": [],
				"description": "Choose from the list, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Target",
		"name": "target",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"tcp-traceroute"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A host name or an IPv4 or IPv6 address",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.target"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"tcp-traceroute"
				]
			}
		},
		"options": [
			{
				"displayName": "IP Address Family",
				"name": "ipVersion",
				"type": "options",
				"options": [
					{
						"name": "Auto-Detect",
						"value": "auto"
					},
					{
						"name": "IPv4 Only (A)",
						"value": "ipv4"
					},
					{
						"name": "IPv6 Only (AAAA)",
						"value": "ipv6"
					}
				],
				"default": "auto",
				"description": "IP address family to test over: auto (default: IPv4 with IPv6 fallback), ipv4 (A records only), or ipv6 (AAAA records only, routed through IPv6-capable probes)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ipVersion"
					}
				}
			},
			{
				"displayName": "Port",
				"name": "port",
				"type": "number",
				"default": 443,
				"typeOptions": {
					"minValue": 1,
					"maxValue": 65535
				},
				"description": "TCP port. Port 445 (SMB) is blocked outbound.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.port"
					}
				}
			},
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getVmProbeRegions"
				},
				"default": [],
				"description": "Choose from available VM probe locations, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Target",
		"name": "target",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"traceroute"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A host name or an IPv4 or IPv6 address",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.target"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"traceroute"
				]
			}
		},
		"options": [
			{
				"displayName": "IP Address Family",
				"name": "ipVersion",
				"type": "options",
				"options": [
					{
						"name": "Auto-Detect",
						"value": "auto"
					},
					{
						"name": "IPv4 Only (A)",
						"value": "ipv4"
					},
					{
						"name": "IPv6 Only (AAAA)",
						"value": "ipv6"
					}
				],
				"default": "auto",
				"description": "IP address family to test over: auto (default: IPv4 with IPv6 fallback), ipv4 (A records only), or ipv6 (AAAA records only, routed through IPv6-capable probes)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ipVersion"
					}
				}
			},
			{
				"displayName": "Probe Mode",
				"name": "mode",
				"type": "options",
				"options": [
					{
						"name": "ICMP",
						"value": "icmp"
					},
					{
						"name": "TCP 443",
						"value": "tcp443"
					},
					{
						"name": "UDP",
						"value": "udp"
					}
				],
				"default": "icmp",
				"description": "Method. Leave out for auto: ICMP, then TCP 443, then UDP, keeping whichever gets furthest.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.mode"
					}
				}
			},
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getVmProbeRegions"
				},
				"default": [],
				"description": "Choose from available VM probe locations, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Target",
		"name": "target",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"port-scan"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A host name or an IPv4 or IPv6 address",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.target"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"port-scan"
				]
			}
		},
		"options": [
			{
				"displayName": "IP Address Family",
				"name": "ipVersion",
				"type": "options",
				"options": [
					{
						"name": "Auto-Detect",
						"value": "auto"
					},
					{
						"name": "IPv4 Only (A)",
						"value": "ipv4"
					},
					{
						"name": "IPv6 Only (AAAA)",
						"value": "ipv6"
					}
				],
				"default": "auto",
				"description": "IP address family to test over: auto (default: IPv4 with IPv6 fallback), ipv4 (A records only), or ipv6 (AAAA records only, routed through IPv6-capable probes)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ipVersion"
					}
				}
			}
		]
	},
	{
		"displayName": "Target",
		"name": "target",
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"mtu"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A host name or an IPv4 or IPv6 address",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.target"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"network"
				],
				"operation": [
					"mtu"
				]
			}
		},
		"options": [
			{
				"displayName": "IP Address Family",
				"name": "ipVersion",
				"type": "options",
				"options": [
					{
						"name": "Auto-Detect",
						"value": "auto"
					},
					{
						"name": "IPv4 Only (A)",
						"value": "ipv4"
					},
					{
						"name": "IPv6 Only (AAAA)",
						"value": "ipv6"
					}
				],
				"default": "auto",
				"description": "IP address family to test over: auto (default: IPv4 with IPv6 fallback), ipv4 (A records only), or ipv6 (AAAA records only, routed through IPv6-capable probes)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ipVersion"
					}
				}
			},
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getVmProbeRegions"
				},
				"default": [],
				"description": "Choose from available VM probe locations, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"bot-operator"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"bulk-redirects"
				]
			}
		},
		"required": true,
		"type": "string",
		"typeOptions": {
			"rows": 5
		},
		"default": "",
		"placeholder": "http://github.com https://www.github.com",
		"description": "URLs or domains (one per line), or migration pairs like \"https://old.example/a -> https://new.example/b\". Up to 10 signed out, 25 free account, or up to 100-250 with a one-off pass or Pro/Team plan.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"bulk-redirects"
				]
			}
		},
		"options": [
			{
				"displayName": "Check Canonical Variants",
				"name": "canonicalVariants",
				"type": "boolean",
				"default": false,
				"description": "Whether to expand each bare domain into all 4 canonical variants (http/https x apex/www) to verify they collapse cleanly in one hop",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.canonicalVariants"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"favicon"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "https://example.com/",
		"description": "A URL or a bare domain (https:// is added)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.url"
			}
		}
	},
	{
		"displayName": "URL",
		"name": "url",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"geoblock"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "https://example.com/",
		"description": "A URL or a bare domain (https:// is added)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.url"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"geoblock"
				]
			}
		},
		"options": [
			{
				"displayName": "Accept-Language Header",
				"name": "acceptLanguage",
				"type": "options",
				"options": [
					{
						"name": "English (en)",
						"value": "en"
					},
					{
						"name": "Local Probe Language",
						"value": "local"
					}
				],
				"default": "en",
				"description": "Accept-Language header sent by probes: en (default: en;q=0.9,*;q=0.5 everywhere) or local (matches each probe location language, for example de-DE from Frankfurt or ja-JP from Tokyo)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.acceptLanguage"
					}
				}
			},
			{
				"displayName": "Follow Redirects",
				"name": "followRedirects",
				"type": "boolean",
				"default": true,
				"description": "Whether to follow up to 6 HTTP redirects (default true). Set false to inspect the first-hop status and Location header from each region without following redirects.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.followRedirects"
					}
				}
			},
			{
				"displayName": "HTTP Method",
				"name": "method",
				"type": "options",
				"options": [
					{
						"name": "GET",
						"value": "GET"
					},
					{
						"name": "HEAD",
						"value": "HEAD"
					}
				],
				"default": "GET",
				"description": "HTTP method. GET (default) fetches up to 256 KB of HTML to detect soft geo-blocks, WAF challenges, and page differences; HEAD checks status codes, headers, and redirects only.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.method"
					}
				}
			},
			{
				"displayName": "IP Address Family",
				"name": "ipVersion",
				"type": "options",
				"options": [
					{
						"name": "Auto-Detect",
						"value": "auto"
					},
					{
						"name": "IPv4 Only (A)",
						"value": "ipv4"
					},
					{
						"name": "IPv6 Only (AAAA)",
						"value": "ipv6"
					}
				],
				"default": "auto",
				"description": "IP address family to connect over: auto (default: prefers IPv4 with IPv6 fallback), ipv4 (A records only), or ipv6 (AAAA records only, routed through IPv6-capable probes)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ipVersion"
					}
				}
			},
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getProbeRegions"
				},
				"default": [],
				"description": "Choose from the list, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "User-Agent Preset",
				"name": "ua",
				"type": "options",
				"options": [
					{
						"name": "Android (Mobile)",
						"value": "android"
					},
					{
						"name": "Chrome (Desktop)",
						"value": "chrome"
					},
					{
						"name": "Firefox (Desktop)",
						"value": "firefox"
					},
					{
						"name": "Googlebot",
						"value": "googlebot"
					},
					{
						"name": "iPhone (Mobile)",
						"value": "iphone"
					},
					{
						"name": "middle.network Default",
						"value": "default"
					}
				],
				"default": "chrome",
				"description": "Client User-Agent preset to send (every option appends MiddleNetwork-User/1.0 and Web Bot Auth signatures; default = bare MiddleNetwork-User probe UA)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ua"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"http"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "https://example.com/",
		"description": "The page to fetch. A bare domain gets https:// in front.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.url"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"http"
				]
			}
		},
		"options": [
			{
				"displayName": "HTTP Method",
				"name": "method",
				"type": "options",
				"options": [
					{
						"name": "GET",
						"value": "GET"
					},
					{
						"name": "HEAD",
						"value": "HEAD"
					}
				],
				"default": "GET",
				"description": "HTTP method",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.method"
					}
				}
			},
			{
				"displayName": "IP Address Family",
				"name": "ipVersion",
				"type": "options",
				"options": [
					{
						"name": "Auto-Detect",
						"value": "auto"
					},
					{
						"name": "IPv4 Only (A)",
						"value": "ipv4"
					},
					{
						"name": "IPv6 Only (AAAA)",
						"value": "ipv6"
					}
				],
				"default": "auto",
				"description": "IP address family to test over: auto (default: IPv4 with IPv6 fallback), ipv4 (A records only), or ipv6 (AAAA records only, routed through IPv6-capable probes)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ipVersion"
					}
				}
			},
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getProbeRegions"
				},
				"default": [],
				"description": "Choose from the list, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "User-Agent Preset",
				"name": "ua",
				"type": "options",
				"options": [
					{
						"name": "Android (Mobile)",
						"value": "android"
					},
					{
						"name": "Chrome (Desktop)",
						"value": "chrome"
					},
					{
						"name": "Firefox (Desktop)",
						"value": "firefox"
					},
					{
						"name": "Googlebot",
						"value": "googlebot"
					},
					{
						"name": "iPhone (Mobile)",
						"value": "iphone"
					},
					{
						"name": "middle.network Default",
						"value": "default"
					}
				],
				"default": "chrome",
				"description": "Client User-Agent preset to send (every option appends MiddleNetwork-User/1.0 and Web Bot Auth signatures; default = bare MiddleNetwork-User probe UA)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ua"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"meta-links"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "https://example.com/",
		"description": "A URL or a bare domain (https:// is added)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.url"
			}
		}
	},
	{
		"displayName": "Domain",
		"name": "domain",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"crawler-files"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "example.com",
		"description": "A domain name, such as example.com. A URL is accepted and its host name is used.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.domain"
			}
		}
	},
	{
		"displayName": "URL",
		"name": "url",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"web-bot-auth"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "https://example.com/",
		"description": "A URL or a bare domain (https:// is added)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.url"
			}
		}
	},
	{
		"displayName": "URL",
		"name": "url",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"is-it-down"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "https://example.com/",
		"description": "A URL or a bare domain (https:// is added)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.url"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"is-it-down"
				]
			}
		},
		"options": [
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getProbeRegions"
				},
				"default": [],
				"description": "Choose from the list, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"security-txt"
				]
			}
		},
		"type": "string",
		"typeOptions": {
			"rows": 5
		},
		"default": "",
		"placeholder": "Contact: mailto:security@example.com Expires: 2027-09-30T00:00:00Z Preferred-Lan",
		"description": "Raw security.txt contents (unsigned or OpenPGP cleartext-signed) to decipher and validate against RFC 9116. Provide either text or structured fields below to generate a new file.",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text",
				"value": "={{$value || undefined}}"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"security-txt"
				]
			}
		},
		"options": [
			{
				"displayName": "Acknowledgments URLs",
				"name": "acknowledgments",
				"type": "string",
				"default": "",
				"placeholder": "item1, item2",
				"description": "Generator mode: optional HTTPS URL(s) to a researcher Hall of Fame or acknowledgments page. Comma-separated list.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.acknowledgments",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Canonical URLs",
				"name": "canonical",
				"type": "string",
				"default": "",
				"placeholder": "item1, item2",
				"description": "Generator mode: optional canonical HTTPS URL(s) where the security.txt file is hosted. Comma-separated list.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.canonical",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Comment Header",
				"name": "comment",
				"type": "string",
				"default": "",
				"description": "Generator mode: optional comment header line(s) prepended with \"#\"",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.comment",
						"value": "={{$value || undefined}}"
					}
				}
			},
			{
				"displayName": "CSAF Feed URLs",
				"name": "csaf",
				"type": "string",
				"default": "",
				"placeholder": "item1, item2",
				"description": "Generator mode: optional HTTPS URL(s) to an OASIS CSAF provider-metadata.json feed. Comma-separated list.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.csaf",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Domain",
				"name": "domain",
				"type": "string",
				"default": "",
				"placeholder": "example.com",
				"description": "Optional domain host used to cross-check Canonical URLs or derive a default Canonical when generating",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.domain",
						"value": "={{$value || undefined}}"
					}
				}
			},
			{
				"displayName": "Expiry Days Ahead",
				"name": "expiresDays",
				"type": "number",
				"default": 300,
				"typeOptions": {
					"minValue": 1,
					"maxValue": 365
				},
				"description": "Generator mode: days from now for Expires when expires is omitted (1 to 365; RFC 9116 recommends under 1 year)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.expiresDays"
					}
				}
			},
			{
				"displayName": "Expiry Timestamp",
				"name": "expires",
				"type": "string",
				"default": "",
				"description": "Generator mode: RFC 3339 expiry timestamp (YYYY-MM-DDTHH:MM:SSZ) or YYYY-MM-DD date. Omit to default to expiresDays ahead.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.expires",
						"value": "={{$value || undefined}}"
					}
				}
			},
			{
				"displayName": "PGP Encryption Key URIs",
				"name": "encryption",
				"type": "string",
				"default": "",
				"placeholder": "item1, item2",
				"description": "Generator mode: optional public PGP key URIs (https://, openpgp4fpr:, or dns:). Never send a private key. Comma-separated list.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.encryption",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Preferred Languages",
				"name": "preferredLanguages",
				"type": "string",
				"default": "",
				"description": "Generator mode: optional comma-separated BCP 47 language tags in preference order (for example \"en, de\")",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.preferredLanguages",
						"value": "={{$value || undefined}}"
					}
				}
			},
			{
				"displayName": "Security Contacts",
				"name": "contacts",
				"type": "string",
				"default": "",
				"placeholder": "item1, item2",
				"description": "Generator mode: one or more reporting URIs in preference order (mailto:, https://, or tel:; bare emails are prefixed with mailto:). Comma-separated list.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.contacts",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Security Hiring URLs",
				"name": "hiring",
				"type": "string",
				"default": "",
				"placeholder": "item1, item2",
				"description": "Generator mode: optional HTTPS URL(s) to security job openings. Comma-separated list.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.hiring",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Vulnerability Disclosure Policy URLs",
				"name": "policy",
				"type": "string",
				"default": "",
				"placeholder": "item1, item2",
				"description": "Generator mode: optional HTTPS URL(s) to the vulnerability disclosure policy. Comma-separated list.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.policy",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"tech-detect"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "https://example.com/",
		"description": "A URL or a bare domain (https:// is added)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.url"
			}
		}
	},
	{
		"displayName": "URL",
		"name": "url",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"security-headers"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "https://example.com/",
		"description": "A URL or a bare domain (https:// is added)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.url"
			}
		}
	},
	{
		"displayName": "URL",
		"name": "url",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"hostile-check"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "https://example.com/",
		"description": "A URL or a bare domain (https:// is added)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.url"
			}
		}
	},
	{
		"displayName": "Text",
		"name": "text",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"robots-builder"
				]
			}
		},
		"required": true,
		"type": "string",
		"typeOptions": {
			"rows": 5
		},
		"default": "",
		"placeholder": "User-agent: * Allow: / User-agent: GPTBot Disallow: / Sitemap: https://example.c",
		"description": "Draft or existing robots.txt contents to validate, audit for security warnings, and test against URL paths",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"robots-builder"
				]
			}
		},
		"options": [
			{
				"displayName": "Domain",
				"name": "domain",
				"type": "string",
				"default": "",
				"placeholder": "example.com",
				"description": "Optional domain label for the draft robots.txt",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.domain",
						"value": "={{$value || undefined}}"
					}
				}
			},
			{
				"displayName": "Target Bots",
				"name": "bots",
				"type": "string",
				"default": "",
				"placeholder": "Googlebot, GPTBot, ClaudeBot",
				"description": "Optional list of User-agent tokens to evaluate (defaults to major search, AI search, and AI training bots). Comma-separated list.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.bots",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "Test URLs",
				"name": "testUrls",
				"type": "string",
				"default": "",
				"placeholder": "/, /blog/, /admin/",
				"description": "Optional list of URLs or paths (e.g. /blog/post, /admin/) to test with RFC 9309 longest-match rules. Comma-separated list.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.testUrls",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"web-speed"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "https://example.com/",
		"description": "A URL or a bare domain (https:// is added)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.url"
			}
		}
	},
	{
		"displayName": "Additional Fields",
		"name": "additionalFields",
		"type": "collection",
		"placeholder": "Add Field",
		"default": {},
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"web-speed"
				]
			}
		},
		"options": [
			{
				"displayName": "Include HTML Compression & Asset Weight Audit",
				"name": "includeAssets",
				"type": "boolean",
				"default": true,
				"description": "Whether to run a single-pass HTML compression and linked-asset weight audit (up to 30 scripts, styles, and images) alongside regional timings (default true). Set false for fast multi-region network timing only.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.includeAssets"
					}
				}
			},
			{
				"displayName": "IP Address Family",
				"name": "ipVersion",
				"type": "options",
				"options": [
					{
						"name": "Auto-Detect",
						"value": "auto"
					},
					{
						"name": "IPv4 Only (A)",
						"value": "ipv4"
					},
					{
						"name": "IPv6 Only (AAAA)",
						"value": "ipv6"
					}
				],
				"default": "auto",
				"description": "IP address family to test over: auto (default: IPv4 with IPv6 fallback), ipv4 (A records only), or ipv6 (AAAA records only, routed through IPv6-capable probes)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ipVersion"
					}
				}
			},
			{
				"displayName": "Probe Region Names or IDs",
				"name": "regions",
				"type": "multiOptions",
				"typeOptions": {
					"loadOptionsMethod": "getProbeRegions"
				},
				"default": [],
				"description": "Choose from the list, or specify canonical <country>-<city> IDs using an <a href=\"https://docs.n8n.io/code/expressions/\">expression</a>",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(\",\").map((item) => item.trim()).filter(Boolean).length ? String($value).split(\",\").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}"
					}
				}
			},
			{
				"displayName": "User-Agent Preset",
				"name": "ua",
				"type": "options",
				"options": [
					{
						"name": "Android (Mobile)",
						"value": "android"
					},
					{
						"name": "Chrome (Desktop)",
						"value": "chrome"
					},
					{
						"name": "Firefox (Desktop)",
						"value": "firefox"
					},
					{
						"name": "Googlebot",
						"value": "googlebot"
					},
					{
						"name": "iPhone (Mobile)",
						"value": "iphone"
					},
					{
						"name": "middle.network Default",
						"value": "default"
					}
				],
				"default": "chrome",
				"description": "Client User-Agent preset to send (every option appends MiddleNetwork-User/1.0 and Web Bot Auth signatures; default = bare MiddleNetwork-User probe UA)",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ua"
					}
				}
			}
		]
	},
	{
		"displayName": "URL",
		"name": "url",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"redirects"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "https://example.com/",
		"description": "A URL or a bare domain (https:// is added)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.url"
			}
		}
	},
	{
		"displayName": "URL",
		"name": "url",
		"displayOptions": {
			"show": {
				"resource": [
					"website"
				],
				"operation": [
					"sitemap"
				]
			}
		},
		"required": true,
		"type": "string",
		"default": "",
		"placeholder": "https://example.com/",
		"description": "The site, or the sitemap's own URL",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.url"
			}
		}
	}
];
