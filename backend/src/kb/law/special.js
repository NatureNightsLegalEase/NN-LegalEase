'use strict';
// Cybercrime, women, children and other special criminal laws that sit beside the PPC and CrPC.
// The cybercrime (PECA 2016) and Punjab women-protection entries that were already in the knowledge base stay as they were;
// this file adds the rest of PECA 2016 and the other laws a victim, a family or a lawyer is likely to need.
// Rows are [section or part, title, plain-language summary, optional Urdu title]. Legal INFORMATION only.

const statutes = [
  { short_code: 'ARITA2021', name: 'Anti-Rape (Investigation and Trial) Act, 2021', year: 2021 },
  { short_code: 'ZAINAB2020', name: 'Zainab Alert, Response and Recovery Act, 2020', year: 2020 },
  { short_code: 'JJSA2018', name: 'Juvenile Justice System Act, 2018', year: 2018 },
  { short_code: 'CMRA1929', name: 'Child Marriage Restraint Act, 1929 (as amended)', year: 1929 },
  { short_code: 'PTPA2018', name: 'Prevention of Trafficking in Persons Act, 2018', year: 2018 },
  { short_code: 'WORKPLACE2010', name: 'Protection against Harassment of Women at the Workplace Act, 2010', year: 2010 },
  { short_code: 'ACID2010', name: 'Acid Control and Acid Crime Prevention Act, 2010', year: 2010 },
  { short_code: 'PDNCA2004', name: 'Punjab Destitute and Neglected Children Act, 2004', year: 2004 },
  { short_code: 'PWPAA2017', name: 'Punjab Women Protection Authority Act, 2017', year: 2017 },
  { short_code: 'BLSA1992', name: 'Bonded Labour System (Abolition) Act, 1992', year: 1992 },
  { short_code: 'ECA1991', name: 'Employment of Children Act, 1991', year: 1991 },
  { short_code: 'ZINA1979', name: 'Offence of Zina (Enforcement of Hudood) Ordinance, 1979 (as amended in 2006)', year: 1979 },
  { short_code: 'QAZF1979', name: 'Offence of Qazf (Enforcement of Hadd) Ordinance, 1979', year: 1979 },
  { short_code: 'ATA1997', name: 'Anti-Terrorism Act, 1997', year: 1997 },
  { short_code: 'CNSA1997', name: 'Control of Narcotic Substances Act, 1997', year: 1997 },
  { short_code: 'ARMS2013', name: 'Arms laws (Pakistan Arms Ordinance, 1965 and provincial Arms Acts)', year: 1965 },
  { short_code: 'NAO1999', name: 'National Accountability Ordinance, 1999', year: 1999 },
  { short_code: 'QSO1984', name: 'Qanun-e-Shahadat Order, 1984 (law of evidence)', year: 1984 },
];

// groups[statute short_code] = rows. A statute with no row prefix 'Section' uses the part names shown.
const groups = {
  PECA2016: [
    ['Section 4', 'Unauthorised copying or transmission of data', 'Copying or transmitting data held on an information system, or on a device, without authority.'],
    ['Section 5', 'Interference with an information system or data', 'Damaging, deleting, altering or suppressing data or interfering with an information system, such as wiping or locking someone\u2019s phone or account.'],
    ['Sections 6 to 8', 'Offences against critical infrastructure', 'Unauthorised access to, copying of data from, or interference with a critical information system or critical infrastructure data, with heavier punishments than the ordinary offences.'],
    ['Section 9', 'Glorification of an offence or of terrorism', 'Using an information system to glorify an offence relating to terrorism, or a person convicted of one, or to justify it.'],
    ['Section 10', 'Cyber terrorism', 'Committing or threatening an act under sections 6, 7, 8 or 9 with the intent to coerce or intimidate the government or the public, or to advance a religious, ethnic or sectarian cause.'],
    ['Section 11', 'Hate speech', 'Preparing or disseminating information through an information system that advances or is likely to advance hatred on the basis of religion, sectarian or ethnic grounds.'],
    ['Section 12', 'Recruitment, funding and planning of terrorism', 'Using an information system to recruit for, fund or plan terrorism.'],
    ['Section 13', 'Electronic forgery', 'Interfering with data or an information system to make a false document, or an electronic record, with intent to cause damage or injury, or to make it appear genuine.'],
    ['Section 15', 'Making, obtaining or supplying a device for use in an offence', 'Producing, selling, obtaining or possessing a device, program or password intended for use in committing a PECA offence.'],
    ['Section 17', 'Unauthorised issue of SIM cards and similar devices', 'Selling or providing SIM cards, re-usable identification devices or other tools without verification of identity, which is a common source of anonymous harassment.'],
    ['Section 18', 'Tampering with communication equipment', 'Unauthorised use of or tampering with communication equipment, such as IMEI numbers.'],
    ['Section 19', 'Unauthorised interception', 'Intercepting, without authority, any non-public transmission of data to, from or within an information system.'],
    ['Section 23', 'Malicious code', 'Writing, offering, making available or spreading malicious code (such as a virus or spyware) with the intent to cause harm, including stalkerware on another person\u2019s phone.'],
    ['Section 25', 'Spamming', 'Transmitting harmful, fraudulent, misleading, illegal or unsolicited information to any person without permission, including in large volume.'],
    ['Section 26', 'Spoofing', 'Dishonestly establishing a website or sending information while pretending to be another person or source, with intent to deceive and cause harm.'],
    ['Section 37', 'Unlawful online content: removal or blocking by PTA', 'The Pakistan Telecommunication Authority can remove or block online content on specified grounds. The Removal and Blocking of Unlawful Online Content Rules and the PTA complaint portal explain how to ask for removal of content such as private images.'],
    ['Chapter on procedure', 'Investigation, preservation of data and search under PECA', 'The investigation agency (NCCIA) can ask for data to be preserved, ask for or collect traffic and content data, and search and seize devices, usually with a court warrant. Keep your evidence unchanged and give it to the investigating officer.'],
  ],
  ARITA2021: [
    ['Special courts', 'Special Courts for rape trials', 'The Act provides for special courts for the speedy trial of rape cases and sets short time limits for investigation and trial.'],
    ['Anti-Rape Crisis Cells', 'Anti-Rape Crisis Cells and special investigation teams', 'Provides for an Anti-Rape Crisis Cell to respond to reports, arrange the medical examination, collect evidence and support the victim, and for specialised investigation of rape cases.'],
    ['Victim protection', 'Protection of the victim\u2019s identity and dignity in rape cases', 'The identity of the victim is protected, the trial can be held in camera, and questions about the victim\u2019s character or past sexual conduct are prohibited. Legal aid is available to the victim.'],
  ],
  ZAINAB2020: [
    ['Missing child alert', 'Reporting a missing or abducted child (Zainab Alert)', 'A missing or abducted child under eighteen can be reported to the police or to the helpline 1099. The police must register an FIR without delay, an alert is raised, and a search and recovery effort begins within a short fixed time. The Act also sets punishments for those who neglect or delay.'],
  ],
  JJSA2018: [
    ['Juvenile courts', 'Children in conflict with the law: juvenile courts and diversion', 'A child under eighteen accused of an offence is dealt with by a Juvenile Court and not tried with adults. The Act provides for age determination, legal aid, bail, separate detention, diversion from formal prosecution, and a ban on the death sentence for a person under eighteen at the time of the offence.'],
  ],
  CMRA1929: [
    ['Child marriage', 'Child marriage is an offence', 'Marrying a child below the legal age, arranging or performing such a marriage, or being the adult who marries a child, are offences. The minimum age is not the same in every province and in the Islamabad Capital Territory (some set eighteen for both sexes). Forcing someone to marry also falls under PPC 498B.', 'کم عمری کی شادی'],
  ],
  PTPA2018: [
    ['Trafficking', 'Trafficking in persons and smuggling of migrants', 'Recruiting, transporting, harbouring or receiving a person by force, fraud or abuse of power for exploitation (forced labour, sexual exploitation, organ removal) is an offence, with heavier punishment where the victim is a child or a woman. The FIA investigates and victims can be given protection and assistance.'],
  ],
  WORKPLACE2010: [
    ['Harassment at work', 'Sexual harassment at the workplace: complaint and inquiry', 'Every organisation must adopt a Code of Conduct and set up an Inquiry Committee of three members, including at least one woman. A complaint can be made orally or in writing to the Committee, which must complete its inquiry within thirty days. Penalties range from censure to removal from service and a fine. An appeal can be made to the Ombudsperson (federal or provincial), and a complaint can also be made directly to the Ombudsperson.', 'کام کی جگہ پر ہراسانی'],
  ],
  ACID2010: [
    ['Acid crimes', 'Acid attacks: offences, medical care and control of acid', 'Acid attacks are punished under PPC 336A with long terms of imprisonment up to life and a heavy fine. The Act also regulates the sale of acid and provides for treatment and rehabilitation of victims.'],
  ],
  PDNCA2004: [
    ['Child protection', 'Destitute, neglected and abused children in Punjab: Child Protection and Welfare Bureau', 'The Child Protection and Welfare Bureau (helpline 1121) can take a destitute or neglected child into protection, and a Child Protection Court decides on custody and care. Any person can report a child in need.'],
  ],
  PWPAA2017: [
    ['Women protection', 'Punjab Women Protection Authority', 'Sets up a Punjab Women Protection Authority to coordinate Violence Against Women Centres and the protection services under the Punjab Protection of Women against Violence Act, 2016.'],
  ],
  BLSA1992: [
    ['Bonded labour', 'Bonded labour is abolished and is an offence', 'A person cannot be forced to work to pay off a debt (peshgi). Existing bonded labour debts are extinguished, and compelling bonded labour is punishable. Complaints go to the District Vigilance Committee or the police.'],
  ],
  ECA1991: [
    ['Child labour', 'Employment of children', 'Children under fourteen cannot be employed in the listed hazardous occupations and processes, and adolescents work under conditions (such as limited hours and rest). Provinces have their own laws as well.'],
  ],
  ZINA1979: [
    ['Zina', 'Zina Ordinance and the 2006 amendments', 'Rape is dealt with under the PPC (ss.375 and 376). Consensual sexual intercourse outside marriage (zina) remains an offence under the Ordinance, with special safeguards for women accused of it: a complaint is made to the Court of Session (CrPC s.203A), and only a senior police officer can investigate a woman accused of zina (CrPC s.156B). False accusation (qazf) is also punishable.'],
  ],
  QAZF1979: [
    ['Qazf', 'Qazf: false accusation of zina', 'Making a false accusation of zina against a person is the offence of qazf and carries punishment as the Ordinance provides, with procedure set by CrPC s.203B.'],
  ],
  ATA1997: [
    ['Terrorism', 'Anti-Terrorism Act: terrorism offences and Anti-Terrorism Courts', 'A special law for terrorist acts and scheduled offences, tried by Anti-Terrorism Courts with a special procedure, tighter time limits for trial and stricter bail rules than the ordinary Code. Some cases of kidnapping for ransom and other serious offences can fall under it.'],
  ],
  CNSA1997: [
    ['Narcotics', 'Control of Narcotic Substances Act: drug offences', 'The special law on the production, trafficking, possession and use of narcotic drugs and psychotropic substances, with Special Courts and penalties that depend on the type and quantity of the substance.'],
  ],
  ARMS2013: [
    ['Arms', 'Arms and ammunition offences', 'Possession, carrying and trade in arms and ammunition are regulated by licence. Unlicensed possession of arms is an offence under the federal Pakistan Arms Ordinance and provincial laws.'],
  ],
  NAO1999: [
    ['Corruption', 'National Accountability Ordinance: corruption and corrupt practices', 'The special law for corruption and corrupt practices by public office holders and others, investigated by the National Accountability Bureau and tried by Accountability Courts. Corruption offences in the PPC (ss.161 to 165B) also exist.'],
  ],
  QSO1984: [
    ['Evidence', 'Qanun-e-Shahadat Order: rules of evidence in criminal and civil trials', 'Sets out what counts as evidence, relevant facts, admissions and confessions, expert opinion, electronic documents and modern devices (including Article 164), burden of proof, competence and compellability of witnesses, and the proof of documents. It underlies how digital evidence from your vault is used in court.'],
  ],
};

module.exports = { statutes, groups };
