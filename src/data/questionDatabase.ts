 export const questionDatabase = {
            core1: {
                'Mobile Devices': [
                    {
                        question: "Which of the following is the MOST common type of RAM found in laptops?",
                        options: ["DDR4 DIMM", "SO-DIMM DDR4", "DDR3 DIMM", "RIMM"],
                        correct: 1,
                        explanation: "SO-DIMM (Small Outline Dual In-Line Memory Module) is the standard form factor for laptop RAM due to its compact size."
                    },
                    {
                        question: "A user reports their laptop screen is very dim even at full brightness. Which component is MOST likely causing this issue?",
                        options: ["LCD panel", "Inverter/backlight", "Graphics card", "RAM"],
                        correct: 1,
                        explanation: "The inverter powers the backlight in LCD screens. When it fails, the screen becomes very dim though images may still be visible."
                    },
                    {
                        question: "Which wireless standard provides the fastest theoretical data transfer rate?",
                        options: ["802.11g", "802.11n", "802.11ac", "802.11a"],
                        correct: 2,
                        explanation: "802.11ac (Wi-Fi 5) provides speeds up to 3.5 Gbps, significantly faster than earlier standards."
                    },
                    {
                        question: "What type of connector is commonly used for charging modern smartphones?",
                        options: ["Mini-USB", "Micro-USB", "USB-C", "Lightning"],
                        correct: 2,
                        explanation: "USB-C is the current standard for modern Android devices due to its reversible design and faster charging."
                    },
                    {
                        question: "A tablet's touchscreen is not responding to touch. Which component should be checked first?",
                        options: ["LCD display", "Digitizer", "Battery", "Motherboard"],
                        correct: 1,
                        explanation: "The digitizer is the component that detects touch input. If it fails, the screen display may work but won't respond to touch."
                    },
                    {
                        question: "What is the standard form factor for laptop hard drives?",
                        options: ["2.5 inch", "3.5 inch", "1.8 inch", "5.25 inch"],
                        correct: 0,
                        explanation: "2.5 inch is the standard form factor for laptop hard drives and SSDs due to space constraints."
                    },
                    {
                        question: "Which laptop component is typically NOT user-replaceable in modern ultrabooks?",
                        options: ["RAM", "Storage drive", "Battery", "Keyboard"],
                        correct: 0,
                        explanation: "Many modern ultrabooks have soldered RAM that cannot be upgraded or replaced by users."
                    },
                    {
                        question: "What does the 'Fn' key on a laptop keyboard typically control?",
                        options: ["Function keys only", "Special laptop functions", "External monitor output", "Network connections"],
                        correct: 1,
                        explanation: "The Fn (Function) key activates special laptop functions like brightness, volume, wireless toggle, etc."
                    },
                    {
                        question: "Which type of mobile device typically has a detachable keyboard?",
                        options: ["Smartphone", "Tablet", "2-in-1 laptop", "E-reader"],
                        correct: 2,
                        explanation: "2-in-1 laptops (convertibles) often feature detachable keyboards that allow them to function as tablets."
                    },
                    {
                        question: "What is the primary difference between a tablet and an e-reader?",
                        options: ["Screen size", "Display technology", "Battery life", "Operating system"],
                        correct: 1,
                        explanation: "E-readers typically use e-ink displays that are easier on the eyes and consume less power than tablet LCD screens."
                    },
                    {
                        question: "Which battery technology is most commonly used in modern smartphones?",
                        options: ["Nickel-Cadmium (NiCd)", "Nickel-Metal Hydride (NiMH)", "Lithium-Ion (Li-ion)", "Lead-acid"],
                        correct: 2,
                        explanation: "Lithium-Ion batteries are standard in smartphones due to their high energy density and lack of memory effect."
                    },
                    {
                        question: "What does 'fast charging' technology primarily increase?",
                        options: ["Battery capacity", "Charging current", "Battery voltage", "Power efficiency"],
                        correct: 1,
                        explanation: "Fast charging increases the charging current (amperage) to reduce the time needed to charge the battery."
                    },
                    {
                        question: "What is the purpose of a laptop docking station?",
                        options: ["Increase battery life", "Provide additional ports", "Improve performance", "Reduce heat"],
                        correct: 1,
                        explanation: "Docking stations expand connectivity by providing additional ports like USB, video outputs, and Ethernet."
                    },
                    {
                        question: "Which accessory allows a laptop to connect to multiple external monitors?",
                        options: ["USB hub", "Port replicator", "Docking station", "KVM switch"],
                        correct: 2,
                        explanation: "Docking stations typically include multiple video outputs to support multiple external monitors."
                    },
                    {
                        question: "A laptop keyboard has several keys that don't work. What is the most likely cause?",
                        options: ["Driver corruption", "Liquid damage", "BIOS settings", "Power management"],
                        correct: 1,
                        explanation: "Multiple non-functional keys often indicate liquid damage or debris under the keyboard affecting the membrane."
                    },
                    {
                        question: "A mobile device battery drains very quickly. What should be checked first?",
                        options: ["Background apps", "Screen brightness", "Wireless connections", "All of the above"],
                        correct: 3,
                        explanation: "Battery drain can be caused by background apps, high screen brightness, and active wireless connections."
                    },
                    {
                        question: "Which connector supports both video and audio transmission?",
                        options: ["VGA", "DVI-D", "HDMI", "DisplayPort"],
                        correct: 2,
                        explanation: "HDMI carries both high-definition video and audio signals over a single cable."
                    },
                    {
                        question: "What is the maximum power delivery capability of USB-C Power Delivery?",
                        options: ["15W", "45W", "100W", "240W"],
                        correct: 3,
                        explanation: "USB-C Power Delivery 3.1 can provide up to 240W of power, sufficient for high-power laptops."
                    },
                    {
                        question: "Which Bluetooth class has the longest range?",
                        options: ["Class 1", "Class 2", "Class 3", "Class 4"],
                        correct: 0,
                        explanation: "Bluetooth Class 1 devices have a range of up to 100 meters, compared to Class 2 (10m) and Class 3 (1m)."
                    },
                    {
                        question: "What frequency band does 802.11b operate on?",
                        options: ["2.4 GHz", "5 GHz", "6 GHz", "Both 2.4 and 5 GHz"],
                        correct: 0,
                        explanation: "802.11b operates exclusively on the 2.4 GHz frequency band with a maximum speed of 11 Mbps."
                    }
                ],
                'Networking Technology': [
                    {
                        question: "What is the maximum cable length for Cat 6 Ethernet cable?",
                        options: ["100 feet", "328 feet", "500 feet", "1000 feet"],
                        correct: 1,
                        explanation: "The maximum length for Cat 6 cable is 100 meters (328 feet) for 1000BASE-T Ethernet."
                    },
                    {
                        question: "Which TCP port is used by HTTPS?",
                        options: ["80", "443", "21", "25"],
                        correct: 1,
                        explanation: "HTTPS uses port 443 for secure web traffic. Port 80 is used for standard HTTP."
                    },
                    {
                        question: "What does DHCP stand for?",
                        options: ["Dynamic Host Configuration Protocol", "Direct Host Communication Protocol", "Domain Host Control Protocol", "Data Host Configuration Process"],
                        correct: 0,
                        explanation: "DHCP automatically assigns IP addresses and network configuration to devices on a network."
                    },
                    {
                        question: "Which OSI layer does a router primarily operate at?",
                        options: ["Physical (Layer 1)", "Data Link (Layer 2)", "Network (Layer 3)", "Transport (Layer 4)"],
                        correct: 2,
                        explanation: "Routers operate at the Network layer (Layer 3), making routing decisions based on IP addresses."
                    },
                    {
                        question: "At which OSI layer do switches primarily operate?",
                        options: ["Physical (Layer 1)", "Data Link (Layer 2)", "Network (Layer 3)", "Transport (Layer 4)"],
                        correct: 1,
                        explanation: "Switches operate at the Data Link layer (Layer 2), using MAC addresses for frame forwarding."
                    },
                    {
                        question: "Which service translates domain names to IP addresses?",
                        options: ["DHCP", "DNS", "NAT", "WINS"],
                        correct: 1,
                        explanation: "DNS (Domain Name System) translates human-readable domain names to IP addresses."
                    },
                    {
                        question: "What is the default subnet mask for a Class C network?",
                        options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"],
                        correct: 2,
                        explanation: "Class C networks use a default subnet mask of 255.255.255.0 (/24), allowing 254 usable host addresses."
                    },
                    {
                        question: "Which IP address range is reserved for private networks?",
                        options: ["192.168.0.0-192.168.255.255", "172.16.0.0-172.31.255.255", "10.0.0.0-10.255.255.255", "All of the above"],
                        correct: 3,
                        explanation: "All three ranges are reserved for private networks: 10.x.x.x, 172.16-31.x.x, and 192.168.x.x."
                    },
                    {
                        question: "What frequency does 802.11ac primarily use?",
                        options: ["2.4 GHz", "5 GHz", "6 GHz", "60 GHz"],
                        correct: 1,
                        explanation: "802.11ac operates primarily on the 5 GHz band, though some implementations support dual-band."
                    },
                    {
                        question: "Which wireless security protocol is considered the most secure?",
                        options: ["WEP", "WPA", "WPA2", "WPA3"],
                        correct: 3,
                        explanation: "WPA3 is the latest and most secure wireless security protocol, replacing WPA2."
                    },
                    {
                        question: "What type of cable is immune to electromagnetic interference?",
                        options: ["Coaxial", "STP", "UTP", "Fiber optic"],
                        correct: 3,
                        explanation: "Fiber optic cables use light instead of electrical signals, making them immune to EMI."
                    },
                    {
                        question: "Which connector is used for fiber optic networks?",
                        options: ["RJ-45", "BNC", "SC", "F-connector"],
                        correct: 2,
                        explanation: "SC (Subscriber Connector) is a common fiber optic connector, along with LC and ST connectors."
                    },
                    {
                        question: "What port does SMTP use for email transmission?",
                        options: ["21", "25", "110", "143"],
                        correct: 1,
                        explanation: "SMTP (Simple Mail Transfer Protocol) uses port 25 for sending email messages."
                    },
                    {
                        question: "Which protocol is used for secure file transfer?",
                        options: ["FTP", "SFTP", "HTTP", "SNMP"],
                        correct: 1,
                        explanation: "SFTP (SSH File Transfer Protocol) provides secure file transfer with encryption."
                    },
                    {
                        question: "What does RJ-45 stand for?",
                        options: ["Registered Jack-45", "Routing Junction-45", "Relay Jack-45", "Remote Jack-45"],
                        correct: 0,
                        explanation: "RJ-45 stands for Registered Jack-45, the standard connector for Ethernet networks."
                    },
                    {
                        question: "Which cable category supports 10 Gigabit Ethernet up to 55 meters?",
                        options: ["Cat 5e", "Cat 6", "Cat 6a", "Cat 7"],
                        correct: 1,
                        explanation: "Cat 6 supports 10GBASE-T up to 55 meters, while Cat 6a supports it up to 100 meters."
                    },
                    {
                        question: "Which OSI layer is responsible for end-to-end communication?",
                        options: ["Network", "Transport", "Session", "Application"],
                        correct: 1,
                        explanation: "The Transport layer (Layer 4) handles end-to-end communication and data integrity."
                    },
                    {
                        question: "What protocol does ping use?",
                        options: ["TCP", "UDP", "ICMP", "ARP"],
                        correct: 2,
                        explanation: "Ping uses ICMP (Internet Control Message Protocol) to test network connectivity."
                    },
                    {
                        question: "Which port is used by POP3?",
                        options: ["25", "110", "143", "993"],
                        correct: 1,
                        explanation: "POP3 (Post Office Protocol version 3) uses port 110 for email retrieval."
                    },
                    {
                        question: "What is the purpose of ARP?",
                        options: ["Route discovery", "IP to MAC address resolution", "Error reporting", "Time synchronization"],
                        correct: 1,
                        explanation: "ARP (Address Resolution Protocol) resolves IP addresses to MAC addresses."
                    }
                ],
                'Hardware': [
                    {
                        question: "What is the primary function of the CPU cache?",
                        options: ["Store the operating system", "Provide temporary high-speed storage", "Connect to external devices", "Control system temperature"],
                        correct: 1,
                        explanation: "CPU cache provides high-speed temporary storage for frequently accessed data and instructions."
                    },
                    {
                        question: "Which component supplies power to the motherboard?",
                        options: ["CMOS battery", "Power supply unit", "UPS", "Capacitor"],
                        correct: 1,
                        explanation: "The Power Supply Unit (PSU) converts AC power to DC power needed by computer components."
                    },
                    {
                        question: "What is the maximum theoretical transfer rate of SATA 3.0?",
                        options: ["1.5 Gbps", "3 Gbps", "6 Gbps", "12 Gbps"],
                        correct: 2,
                        explanation: "SATA 3.0 has a maximum theoretical transfer rate of 6 Gbps (600 MB/s)."
                    },
                    {
                        question: "What does POST stand for?",
                        options: ["Power On Self Test", "Program Operating System Test", "Processor Output System Test", "Primary Operating Startup Test"],
                        correct: 0,
                        explanation: "POST (Power On Self Test) is the diagnostic testing sequence run by the computer's BIOS/UEFI when powered on."
                    },
                    {
                        question: "What does DDR stand for in DDR4 RAM?",
                        options: ["Dual Data Rate", "Digital Data Ram", "Dynamic Data Read", "Direct Data Rate"],
                        correct: 0,
                        explanation: "DDR stands for Dual Data Rate, meaning data transfers on both rising and falling clock edges."
                    },
                    {
                        question: "Which RAM speed is faster?",
                        options: ["DDR4-2400", "DDR4-3200", "DDR4-2666", "DDR4-2933"],
                        correct: 1,
                        explanation: "DDR4-3200 operates at 3200 MT/s (mega-transfers per second), faster than the other options."
                    },
                    {
                        question: "What is the standard voltage for DDR4 RAM?",
                        options: ["1.2V", "1.35V", "1.5V", "1.65V"],
                        correct: 0,
                        explanation: "DDR4 operates at 1.2V, lower than DDR3's 1.5V for improved power efficiency."
                    },
                    {
                        question: "Which storage interface provides the fastest data transfer?",
                        options: ["SATA", "NVMe", "IDE", "SCSI"],
                        correct: 1,
                        explanation: "NVMe (Non-Volatile Memory Express) over PCIe provides the fastest storage performance."
                    },
                    {
                        question: "What does SSD stand for?",
                        options: ["Solid State Drive", "Super Speed Drive", "System Storage Device", "Serial Storage Drive"],
                        correct: 0,
                        explanation: "SSD stands for Solid State Drive, using flash memory instead of spinning disks."
                    },
                    {
                        question: "Which hard drive speed is typically faster?",
                        options: ["5400 RPM", "7200 RPM", "10000 RPM", "15000 RPM"],
                        correct: 3,
                        explanation: "15000 RPM drives are the fastest traditional hard drives, though rarely used in consumer systems."
                    },
                    {
                        question: "What does 80 PLUS certification indicate?",
                        options: ["Wattage rating", "Power efficiency", "Safety certification", "Noise level"],
                        correct: 1,
                        explanation: "80 PLUS certification indicates that a PSU is at least 80% efficient under typical loads."
                    },
                    {
                        question: "Which connector provides power to the CPU?",
                        options: ["24-pin ATX", "4/8-pin CPU", "6-pin PCIe", "SATA"],
                        correct: 1,
                        explanation: "The 4-pin or 8-pin CPU power connector provides dedicated power to the processor."
                    },
                    {
                        question: "What voltage does the yellow wire carry in PSU cables?",
                        options: ["3.3V", "5V", "12V", "-12V"],
                        correct: 2,
                        explanation: "Yellow wires carry +12V, used for motors, fans, and high-power components."
                    },
                    {
                        question: "What is thermal throttling?",
                        options: ["Overclocking feature", "Automatic performance reduction due to heat", "Fan speed control", "Temperature monitoring"],
                        correct: 1,
                        explanation: "Thermal throttling reduces CPU performance to prevent overheating damage."
                    },
                    {
                        question: "What is the purpose of thermal paste?",
                        options: ["Electrical insulation", "Heat transfer improvement", "Moisture protection", "Vibration dampening"],
                        correct: 1,
                        explanation: "Thermal paste fills microscopic gaps between CPU and cooler to improve heat transfer."
                    },
                    {
                        question: "Which expansion slot is used for graphics cards?",
                        options: ["PCIe x1", "PCIe x4", "PCIe x8", "PCIe x16"],
                        correct: 3,
                        explanation: "Graphics cards use PCIe x16 slots for maximum bandwidth."
                    },
                    {
                        question: "What does UEFI stand for?",
                        options: ["Unified Extensible Firmware Interface", "Universal External Firmware Interface", "Updated Extensible Firmware Interface", "Uniform External Firmware Interface"],
                        correct: 0,
                        explanation: "UEFI is the modern replacement for BIOS firmware."
                    },
                    {
                        question: "Which motherboard form factor is smallest?",
                        options: ["ATX", "Micro-ATX", "Mini-ITX", "E-ATX"],
                        correct: 2,
                        explanation: "Mini-ITX is the smallest common motherboard form factor at 170mm x 170mm."
                    },
                    {
                        question: "What provides backup power to BIOS settings?",
                        options: ["Main PSU", "CMOS battery", "Capacitors", "UPS"],
                        correct: 1,
                        explanation: "The CMOS battery maintains BIOS settings and system clock when power is off."
                    },
                    {
                        question: "What does overclocking do?",
                        options: ["Reduces power consumption", "Increases component speeds beyond specifications", "Improves stability", "Reduces heat"],
                        correct: 1,
                        explanation: "Overclocking increases component operating frequencies beyond manufacturer specifications."
                    }
                ],
                'Virtualization and Cloud Computing': [
                    {
                        question: "What is a hypervisor?",
                        options: ["A type of CPU", "Software that manages virtual machines", "A cloud storage service", "A network protocol"],
                        correct: 1,
                        explanation: "A hypervisor creates and manages virtual machines, allowing multiple operating systems to run on one physical host."
                    },
                    {
                        question: "Which type of hypervisor runs directly on hardware?",
                        options: ["Type 1", "Type 2", "Type 3", "Hybrid"],
                        correct: 0,
                        explanation: "Type 1 hypervisors (bare-metal) run directly on physical hardware without a host operating system."
                    },
                    {
                        question: "What does SaaS stand for?",
                        options: ["Software as a Service", "Storage as a Service", "Security as a Service", "System as a Service"],
                        correct: 0,
                        explanation: "SaaS delivers applications over the internet, eliminating the need for local installation."
                    },
                    {
                        question: "Which cloud deployment model is exclusively used by one organization?",
                        options: ["Public cloud", "Private cloud", "Hybrid cloud", "Community cloud"],
                        correct: 1,
                        explanation: "Private cloud is dedicated to a single organization, providing greater control and security."
                    },
                    {
                        question: "What is the primary benefit of server virtualization?",
                        options: ["Increased security", "Hardware consolidation", "Faster processing", "Better graphics"],
                        correct: 1,
                        explanation: "Server virtualization allows multiple virtual servers to run on one physical server, maximizing hardware utilization."
                    },
                    {
                        question: "Which service model provides virtual machines?",
                        options: ["SaaS", "PaaS", "IaaS", "FaaS"],
                        correct: 2,
                        explanation: "IaaS (Infrastructure as a Service) provides virtual machines, storage, and networking resources."
                    },
                    {
                        question: "What is an example of PaaS?",
                        options: ["Gmail", "Amazon EC2", "Google App Engine", "Dropbox"],
                        correct: 2,
                        explanation: "Google App Engine is a Platform as a Service that provides development and deployment platform."
                    },
                    {
                        question: "What is the main advantage of public cloud?",
                        options: ["Maximum control", "Lowest cost", "Best security", "Fastest performance"],
                        correct: 1,
                        explanation: "Public clouds offer the lowest cost due to shared resources and economies of scale."
                    },
                    {
                        question: "Which AWS service provides object storage?",
                        options: ["EC2", "S3", "RDS", "Lambda"],
                        correct: 1,
                        explanation: "Amazon S3 (Simple Storage Service) provides scalable object storage in the cloud."
                    },
                    {
                        question: "What does elasticity mean in cloud computing?",
                        options: ["Flexibility", "Automatic resource scaling", "Cost reduction", "High availability"],
                        correct: 1,
                        explanation: "Elasticity automatically scales resources up or down based on demand."
                    },
                    {
                        question: "What is serverless computing?",
                        options: ["Computing without servers", "Function-based computing without server management", "Cloud storage", "Virtual machines"],
                        correct: 1,
                        explanation: "Serverless computing runs functions without requiring server management, scaling automatically."
                    },
                    {
                        question: "What is multi-tenancy in cloud computing?",
                        options: ["Multiple data centers", "Shared resources among customers", "Multiple applications", "Backup systems"],
                        correct: 1,
                        explanation: "Multi-tenancy allows multiple customers to share the same physical resources while maintaining isolation."
                    },
                    {
                        question: "What does CDN stand for?",
                        options: ["Cloud Data Network", "Content Delivery Network", "Central Distribution Node", "Connected Data Network"],
                        correct: 1,
                        explanation: "CDN distributes content across multiple geographic locations to improve performance and availability."
                    },
                    {
                        question: "What is a VM snapshot?",
                        options: ["Performance measurement", "Point-in-time VM state capture", "Network configuration", "Resource allocation"],
                        correct: 1,
                        explanation: "Snapshots capture the complete state of a VM at a specific point in time for backup or testing."
                    },
                    {
                        question: "Which feature allows VMs to move between hosts?",
                        options: ["Live migration", "Cloning", "Templating", "Checkpointing"],
                        correct: 0,
                        explanation: "Live migration moves running VMs between physical hosts without downtime."
                    },
                    {
                        question: "What is a virtual switch?",
                        options: ["Physical network switch", "Software-based network switch", "Cloud service", "Storage system"],
                        correct: 1,
                        explanation: "Virtual switches are software-based switches that connect virtual machines within a hypervisor."
                    },
                    {
                        question: "Which technology allows VM network isolation?",
                        options: ["VLAN", "VPN", "NAT", "DHCP"],
                        correct: 0,
                        explanation: "VLANs provide network segmentation and isolation for different groups of virtual machines."
                    },
                    {
                        question: "What does VPC stand for?",
                        options: ["Virtual Private Cloud", "Virtual Public Cloud", "Virtual Protected Cloud", "Virtual Provisioned Cloud"],
                        correct: 0,
                        explanation: "VPC creates isolated network environments within public cloud infrastructure."
                    },
                    {
                        question: "Which pricing model charges only for resources used?",
                        options: ["Reserved instances", "Spot pricing", "Pay-as-you-go", "Committed use"],
                        correct: 2,
                        explanation: "Pay-as-you-go pricing charges only for actual resource consumption without long-term commitments."
                    },
                    {
                        question: "What is VM sprawl?",
                        options: ["VM performance degradation", "Uncontrolled VM proliferation", "VM security breach", "VM storage overflow"],
                        correct: 1,
                        explanation: "VM sprawl refers to uncontrolled creation and management of virtual machines, leading to resource waste."
                    }
                ],
                'Hardware and Network Troubleshooting': [
                    {
                        question: "A computer won't turn on and there are no lights or sounds. What should be checked first?",
                        options: ["RAM", "Hard drive", "Power supply", "CPU"],
                        correct: 2,
                        explanation: "When there are no signs of power, the power supply is the most likely culprit and should be checked first."
                    },
                    {
                        question: "What does a continuous beep pattern during boot typically indicate?",
                        options: ["CPU failure", "RAM failure", "Power supply failure", "Hard drive failure"],
                        correct: 1,
                        explanation: "Continuous beeping usually indicates RAM problems. Different beep patterns correspond to different hardware issues."
                    },
                    {
                        question: "A network printer cannot be accessed by multiple users. What should be checked first?",
                        options: ["Printer drivers", "Network connectivity", "Print queue", "Printer memory"],
                        correct: 1,
                        explanation: "If multiple users cannot access a network printer, check network connectivity between printer and network first."
                    },
                    {
                        question: "What tool is used to test network connectivity between two devices?",
                        options: ["netstat", "ipconfig", "ping", "tracert"],
                        correct: 2,
                        explanation: "Ping tests basic network connectivity by sending ICMP echo requests and measuring response times."
                    },
                    {
                        question: "A computer randomly shuts down during operation. What is the most likely cause?",
                        options: ["Software corruption", "Overheating", "RAM failure", "Hard drive failure"],
                        correct: 1,
                        explanation: "Random shutdowns are commonly caused by overheating, which triggers thermal protection mechanisms."
                    },
                    {
                        question: "What tool tests RAM for errors?",
                        options: ["MemTest86", "Windows Memory Diagnostic", "Both A and B", "CHKDSK"],
                        correct: 2,
                        explanation: "Both MemTest86 and Windows Memory Diagnostic can comprehensively test RAM for errors."
                    },
                    {
                        question: "A user can browse the internet but cannot access email. Likely cause:",
                        options: ["DNS problems", "Firewall blocking email ports", "Email server issues", "All of the above"],
                        correct: 3,
                        explanation: "Email-specific connectivity issues can result from DNS problems, firewall blocks, or server issues."
                    },
                    {
                        question: "Command 'ipconfig /release' followed by 'ipconfig /renew' is used to:",
                        options: ["Test network speed", "Refresh IP address assignment", "Clear DNS cache", "Reset network adapter"],
                        correct: 1,
                        explanation: "Release and renew commands refresh DHCP IP address assignments for troubleshooting."
                    },
                    {
                        question: "What does 'Request timed out' in ping results indicate?",
                        options: ["Network is slow", "Destination unreachable", "Firewall blocking", "Could be B or C"],
                        correct: 3,
                        explanation: "Ping timeouts can indicate unreachable destinations or firewall blocking ICMP packets."
                    },
                    {
                        question: "APIPA address (169.254.x.x) indicates:",
                        options: ["Static IP configuration", "DHCP server unavailable", "Network adapter failure", "Internet connectivity"],
                        correct: 1,
                        explanation: "APIPA addresses are automatically assigned when DHCP servers are unreachable."
                    },
                    {
                        question: "System boots but displays no video. What should be checked first?",
                        options: ["Monitor cable connections", "Graphics card seating", "Monitor power", "All of the above"],
                        correct: 3,
                        explanation: "No video issues require checking monitor power, cable connections, and graphics card seating."
                    },
                    {
                        question: "Blue screen errors in Windows typically indicate:",
                        options: ["Software conflicts", "Hardware failures", "Driver issues", "All of the above"],
                        correct: 3,
                        explanation: "Blue screens can result from software conflicts, hardware failures, or problematic drivers."
                    },
                    {
                        question: "A hard drive makes clicking sounds. This most likely indicates:",
                        options: ["Normal operation", "Imminent drive failure", "Low power", "Cable issues"],
                        correct: 1,
                        explanation: "Clicking sounds from hard drives typically indicate mechanical failure and potential data loss."
                    },
                    {
                        question: "System runs slowly and frequently freezes. Most likely cause:",
                        options: ["Insufficient RAM", "Malware infection", "Overheating", "All of the above"],
                        correct: 3,
                        explanation: "Slow performance and freezing can result from insufficient RAM, malware, or overheating."
                    },
                    {
                        question: "Cannot access shared folders but internet works. Likely cause:",
                        options: ["Firewall blocking file sharing", "Network discovery disabled", "Permission issues", "All of the above"],
                        correct: 3,
                        explanation: "File sharing issues can stem from firewall blocks, discovery settings, or permissions."
                    },
                    {
                        question: "'Destination host unreachable' error indicates:",
                        options: ["DNS problems", "Routing issues", "Firewall blocking", "Physical connectivity problems"],
                        correct: 1,
                        explanation: "Destination unreachable typically indicates routing problems or network path issues."
                    },
                    {
                        question: "Wireless connection shows excellent signal but no internet. Cause:",
                        options: ["Router internet connection failed", "DNS configuration problems", "Authentication issues", "All of the above"],
                        correct: 3,
                        explanation: "Good wireless signal without internet can indicate router, DNS, or authentication problems."
                    },
                    {
                        question: "What tool shows network adapter configuration?",
                        options: ["ping", "ipconfig", "netstat", "tracert"],
                        correct: 1,
                        explanation: "Ipconfig displays network adapter configuration including IP addresses and DNS settings."
                    },
                    {
                        question: "Network cable tester shows 'open' result. This means:",
                        options: ["Cable is working properly", "Break in cable conductors", "Short circuit in cable", "Cable is too long"],
                        correct: 1,
                        explanation: "Open result indicates broken or disconnected conductors within the network cable."
                    },
                    {
                        question: "System date/time resets on each boot. Cause:",
                        options: ["CMOS battery failure", "BIOS corruption", "Hard drive issues", "RAM problems"],
                        correct: 0,
                        explanation: "Resetting date/time indicates a dead or dying CMOS battery that maintains system settings."
                    }
                ]
            },
            core2: {
                'Operating Systems': [
                    {
                        question: "Which Windows tool is used to manage user accounts and groups?",
                        options: ["Device Manager", "Computer Management", "Local Users and Groups", "System Configuration"],
                        correct: 2,
                        explanation: "Local Users and Groups (lusrmgr.msc) is the dedicated tool for managing user accounts, passwords, and group memberships in Windows."
                    }
                ],
                'Security': [
                    {
                        question: "What type of malware replicates itself across networks?",
                        options: ["Virus", "Worm", "Trojan", "Spyware"],
                        correct: 1,
                        explanation: "Worms are self-replicating malware that spread across networks without requiring user interaction, unlike viruses which need host files."
                    }
                ],
                'Software Troubleshooting': [
                    {
                        question: "A Windows application won't start. What should be checked first?",
                        options: ["Reinstall the application", "Check system requirements", "Update Windows", "Restart computer"],
                        correct: 3,
                        explanation: "A simple restart often resolves temporary software conflicts and should be tried before more complex troubleshooting steps."
                    }
                ],
                'Operational Procedures': [
                    {
                        question: "What should be done before working inside a computer case?",
                        options: ["Back up data", "Ground yourself", "Update drivers", "Clean the case"],
                        correct: 1,
                        explanation: "Grounding yourself prevents static electricity discharge that could damage sensitive electronic components."
                    }
                ]
            }
        };

export const domainInfo = {
  core1: [
    { name: 'Mobile Devices', description: 'Mobile device hardware and troubleshooting' },
    { name: 'Networking Technology', description: 'Network protocols, hardware, and configuration' },
    { name: 'Hardware', description: 'PC hardware components and troubleshooting' },
    { name: 'Virtualization and Cloud Computing', description: 'Virtual machines and cloud services' },
    { name: 'Network Troubleshooting', description: 'Network connectivity and performance issues' }
  ],
  core2: [
    { name: 'Operating Systems', description: 'Windows, macOS, and Linux operating systems' },
    { name: 'Security', description: 'Security concepts, threats, and protection methods' },
    { name: 'Software Troubleshooting', description: 'Software installation and troubleshooting' },
    { name: 'Operational Procedures', description: 'IT procedures, documentation, and best practices' }
  ]
};
