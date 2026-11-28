// Auto-generated from middle.network OpenAPI spec (0.1.0) - 44 operations.
// Regenerate with: npm run generate
import type { INodeProperties } from 'n8n-workflow';
import { handleMiddleNetworkResponse } from './errorHandler';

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
				"name": "Decode Certificate or CSR",
				"value": "cert-decoder",
				"action": "Decode a PEM certificate or CSR",
				"description": "Decode a PEM certificate, chain or CSR",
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
		"default": "cert-decoder"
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
				"action": "Calculate subnet masks, ranges, and usable hosts for a CIDR block",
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
				"action": "Convert between Unicode domain names and Punycode",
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
				"action": "Encode or decode Base64, URL, Hex, or JWT text",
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
				"action": "Look up the hardware vendor for a MAC address",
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
				"action": "Check global DNS propagation for a domain",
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
				"action": "Find discovered subdomains for a domain",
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
				"action": "Parse and format a DNS zone file",
				"description": "Lint and tidy a BIND zone file",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/zone-format",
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
				"name": "List Probe Locations",
				"value": "list-probes",
				"action": "List available global probe locations and tier limits",
				"description": "List probe region IDs, cities, countries, continents, and tier caps to use with global DNS operations",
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
				"action": "Pre-check a domain zone against new nameservers before delegation",
				"description": "Check new nameservers have your records before you switch",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/zone-precheck",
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
				"action": "Validate DNSSEC chain and signatures for a domain",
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
		"default": "dns-health"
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
				"name": "Analyse DMARC Report XML",
				"value": "dmarc-reports",
				"action": "Parse and analyse an aggregate DMARC XML report",
				"description": "Read a DMARC aggregate report in plain English",
				"routing": {
					"request": {
						"method": "POST",
						"url": "/v1/tools/dmarc-reports",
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
				"name": "Check BIMI",
				"value": "bimi",
				"action": "Check BIMI brand indicator records for a domain",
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
				"action": "Check Google and Yahoo bulk email sender compliance for a domain",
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
				"name": "Check DKIM",
				"value": "dkim",
				"action": "Check DKIM signing keys for a domain",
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
				"action": "Check the DMARC policy for a domain",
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
				"action": "Check MTA-STS encryption policy for a domain",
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
				"action": "Check the SPF record and lookup count for a domain",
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
				"action": "Generate an SPF, DMARC, DKIM, BIMI, or MTA-STS record",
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
				"name": "Look Up BGP / ASN",
				"value": "asn",
				"action": "Look up BGP and ASN details for an IP or AS number",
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
				"action": "Look up WHOIS and RDAP registration records for a domain",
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
			}
		],
		"default": "domain-age"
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
				"displayName": "Probe Regions",
				"name": "regions",
				"type": "string",
				"default": "",
				"placeholder": "au-east, us-east, @EU",
				"description": "Probe locations to test from: ids or cities from GET /v1/probes, or [\"all\"]. Leave out for the default set. Comma-separated list.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{$value ? $value.split(\",\").map((item) => item.trim()).filter(Boolean) : undefined}}"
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
						"value": "={{$value.length ? $value : undefined}}"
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
				"displayName": "Probe Regions",
				"name": "regions",
				"type": "string",
				"default": "",
				"placeholder": "au-east, us-east, @EU",
				"description": "Probe locations to test from: ids or cities from GET /v1/probes, or [\"all\"]. Leave out for the default set. Comma-separated list.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{$value ? $value.split(\",\").map((item) => item.trim()).filter(Boolean) : undefined}}"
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
						"value": "={{$value.length ? $value : undefined}}"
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
		"required": true,
		"type": "string",
		"typeOptions": {
			"rows": 5
		},
		"default": "",
		"placeholder": "$ORIGIN example.com. $TTL 3600 @ IN SOA ns1.example.com. hostmaster.example.com.",
		"description": "A BIND-style zone file",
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
					"dns"
				],
				"operation": [
					"zone-format"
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
				"description": "The zone's origin, when the file has no $ORIGIN line",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.domain",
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
						"value": "={{$value.length ? $value : undefined}}"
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
					"zone-precheck"
				]
			}
		},
		"options": [
			{
				"displayName": "Nameserver",
				"name": "ns",
				"type": "string",
				"default": "",
				"placeholder": "ns1.newhost.com,ns2.newhost.com",
				"description": "The new nameservers, comma-separated. Leave out to check the current ones.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.ns",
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
				"displayName": "Probe Regions",
				"name": "regions",
				"type": "string",
				"default": "",
				"placeholder": "au-east, us-east, @EU",
				"description": "Probe locations to test from: ids or cities from GET /v1/probes, or [\"all\"]. Leave out for the default set. Comma-separated list.",
				"routing": {
					"send": {
						"type": "body",
						"property": "input.regions",
						"value": "={{$value ? $value.split(\",\").map((item) => item.trim()).filter(Boolean) : undefined}}"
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
						"value": "={{$value.length ? $value : undefined}}"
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
		"displayName": "Text",
		"name": "text",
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
		"required": true,
		"type": "string",
		"typeOptions": {
			"rows": 5
		},
		"default": "",
		"placeholder": "<?xml version=\"1.0\"?><feedback><report_metadata><org_name>google.com</org_name><",
		"description": "One DMARC aggregate report (the uncompressed XML from the .xml, .zip or .gz file)",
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
		"description": "Which record to build",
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
		"displayName": "Text",
		"name": "text",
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
		"typeOptions": {
			"rows": 5
		},
		"default": "",
		"description": "Generator inputs by type: spf = senders (include:..., IPs or domains) and policy (~all, -all); dmarc = semicolon- or newline-separated key=value pairs (p=reject; rua=dmarc@example.com; adkim=s); bimi = l=<svg-url>; a=<vmc-url>; dkim = selector=<name>; mta-sts = space- or comma-separated MX hosts (leave out to read live MX)",
		"routing": {
			"send": {
				"type": "body",
				"property": "input.text",
				"value": "={{$value || undefined}}"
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
		"description": "An IPv4 or IPv6 address",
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
						"value": "={{$value.length ? $value.join(\",\") : undefined}}"
					}
				}
			}
		]
	}
];
