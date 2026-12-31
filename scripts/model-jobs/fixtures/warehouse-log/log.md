# Halden Outdoor warehouse log, January to March 2027

## How to read this log

- Stock is counted in pieces. A case holds a fixed number of pieces, shown in the table below.
- Each line has an id, a date and time, the site where it was entered, the clerk's initials, and what happened. Unless the text says otherwise, a line is about the site it was entered at.
- Only physical movements change stock: goods received, goods shipped, transfers between the two sites, write-offs, and returns that are put back on the shelf. Quotes, reservations, purchase orders, questions and notes change nothing. A return that is not restocked changes nothing.
- A cycle count sets the stock of that product at that site to the counted number of pieces at that moment, whatever the system said before.
- A correction changes the earlier line it names, as if that line had been entered correctly in the first place. A void line never happened.

## Opening stock on 4 January, in pieces

| Product | Code | Pieces per case | Kiln Road | Harbour Lane |
|---|---|---|---|---|
| Trail mug | TM-350 | 24 | 1184 | 1068 |
| Hydration bottle | HB-1L | 12 | 540 | 539 |
| Camp cutlery set | CK-SET | 20 | 1195 | 834 |
| Headlamp | HL-200 | 10 | 590 | 253 |
| Dry sack | DS-20 | 30 | 1511 | 859 |
| First aid kit | FA-KIT | 8 | 423 | 303 |
| Tent peg bundle | TP-BND | 50 | 1020 | 1748 |
| Sleeping mat | SL-MAT | 6 | 286 | 189 |
| Camp stove | CM-STV | 4 | 194 | 124 |
| Water bladder | WB-500 | 16 | 864 | 435 |
| Rope coil | RP-30 | 15 | 384 | 623 |
| Gaiter pair | GT-PR | 18 | 704 | 630 |

## Log

L001 | 04 Jan 08:11 | Kiln Road | BM | Order 20196 left the building: 67 units of TP-BND.
L002 | 04 Jan 08:48 | Kiln Road | BM | Cycle count WB-500: 864 pieces on the shelf.
L003 | 04 Jan 08:56 | Kiln Road | DT | Quote sent to a customer for 214 FA-KIT. Nothing picked yet.
L004 | 04 Jan 09:29 | Harbour Lane | AL | Order 20188 left the building: five cases of SL-MAT.
L005 | 04 Jan 09:56 | Harbour Lane | BM | Cycle count TM-350: 1069 pieces on the shelf.
L006 | 04 Jan 10:30 | Kiln Road | DT | Shipped 72 x SL-MAT sleeping mats to order 20580.
L007 | 04 Jan 10:49 | Harbour Lane | AL | Sent out 9 cases of TP-BND, order 20478.
L008 | 04 Jan 11:33 | Kiln Road | BM | Order 20963 left the building: 66 pieces of HL-200.
L009 | 04 Jan 11:53 | Kiln Road | DT | 47 pcs of headlamps (HL-200) sent across to Harbour Lane to cover their orders.
L010 | 04 Jan 12:36 | Kiln Road | BM | Return from order 20982: 2 x TM-350, checked and back on the shelf.
L011 | 04 Jan 12:59 | Kiln Road | CS | Sent out 62 pieces of sleeping mats (SL-MAT), order 20952.
L012 | 04 Jan 13:15 | Kiln Road | CS | Sent out 84 pieces of trail mugs (TM-350), order 20147.
L013 | 04 Jan 13:22 | Kiln Road | DT | Received 57 pieces of CM-STV camp stoves from supplier, PO 5742.
L014 | 04 Jan 13:31 | Harbour Lane | BM | Customer return, 4 pieces of first aid kits (FA-KIT). Good condition, restocked.
L015 | 04 Jan 14:05 | Kiln Road | BM | Customer return, 4 x WB-500. Used, binned, nothing goes back into stock.
L016 | 04 Jan 14:25 | Kiln Road | BM | 5 pcs of SL-MAT sleeping mats found damaged on the shelf, written off.
L017 | 04 Jan 15:19 | Harbour Lane | BM | Received ten cases of CM-STV from supplier, PO 5163.
L018 | 04 Jan 15:49 | Kiln Road | CS | Order 20283 left the building: 13 cases of headlamps (HL-200).
L019 | 04 Jan 16:05 | Harbour Lane | DT | Sent out 25 x WB-500, order 20371.
L020 | 04 Jan 16:30 | Kiln Road | AL | Order 20126 left the building: 3 cases of GT-PR gaiter pairs.
L021 | 05 Jan 07:40 | Harbour Lane | AL | Customer asked whether we can do 163 DS-20 by Friday. Told them we would check.
L022 | 05 Jan 07:43 | Harbour Lane | CS | 4 pieces of FA-KIT first aid kits found damaged on the shelf, written off.
L023 | 05 Jan 08:16 | Kiln Road | DT | Reserved 297 pcs of CK-SET for order 20176, ships next week.
L024 | 05 Jan 08:43 | Kiln Road | CS | Sent out 56 units of GT-PR, order 20982.
L025 | 05 Jan 09:13 | Harbour Lane | BM | Counted HL-200 headlamps: 301 pieces.
L026 | 05 Jan 09:34 | Kiln Road | CS | Return from order 20986: 9 units of HL-200, checked and back on the shelf.
L027 | 05 Jan 10:25 | Harbour Lane | AL | 6 pieces of CM-STV camp stoves found damaged on the shelf, written off.
L028 | 05 Jan 10:53 | Harbour Lane | DT | 10 cases of TM-350 sent across to Kiln Road to cover their orders.
L029 | 05 Jan 11:43 | Harbour Lane | DT | Order 20912 left the building: 10 cases of HB-1L hydration bottles.
L030 | 05 Jan 12:31 | Harbour Lane | DT | Stock count, HL-200. 299 pieces counted.
L031 | 05 Jan 13:21 | Kiln Road | BM | Received 21 pieces of first aid kits (FA-KIT) from supplier, PO 5302.
L032 | 05 Jan 14:04 | Harbour Lane | AL | Picked and dispatched 10 cases of WB-500 for order 20669.
L033 | 05 Jan 14:38 | Harbour Lane | BM | Stock count, HL-200. 297 pieces counted.
L034 | 05 Jan 15:25 | Harbour Lane | DT | Moved 20 units of rope coils (RP-30) from Harbour Lane to Kiln Road.
L035 | 05 Jan 15:39 | Kiln Road | BM | Wrote off 3 units of camp stoves (CM-STV), crushed packaging.
L036 | 05 Jan 16:13 | Harbour Lane | CS | Order 20704 left the building: 12 cases of CM-STV camp stoves.
L037 | 05 Jan 16:29 | Kiln Road | BM | Return from order 20559: 7 pcs of SL-MAT, damaged, not restocked.
L038 | 06 Jan 07:13 | Harbour Lane | BM | Return from order 20581: 7 pcs of sleeping mats (SL-MAT), checked and back on the shelf.
L039 | 06 Jan 07:51 | Harbour Lane | BM | Return from order 20431: 4 pieces of TP-BND, damaged, not restocked.
L040 | 06 Jan 08:32 | Kiln Road | CS | Reserved 288 pcs of camp stoves (CM-STV) for order 20235, ships next week.
L041 | 06 Jan 08:43 | Kiln Road | DT | Cycle count TM-350: 1343 pieces on the shelf.
L042 | 06 Jan 09:46 | Kiln Road | AL | Picked and dispatched 57 pcs of camp cutlery sets (CK-SET) for order 20358.
L043 | 06 Jan 10:02 | Harbour Lane | DT | Note: shelf label for RP-30 replaced.
L044 | 06 Jan 10:18 | Harbour Lane | AL | Sent out 4 cases of water bladders (WB-500), order 20244.
L045 | 06 Jan 10:49 | Kiln Road | CS | Scrapped 5 units of DS-20 after a forklift knock.
L046 | 06 Jan 11:48 | Harbour Lane | BM | L036 has the wrong product code. Should be CK-SET instead of CM-STV, same quantity.
L047 | 06 Jan 12:25 | Kiln Road | CS | Supplier says the next delivery of HL-200 headlamps will be 180 pieces, date to be confirmed.
L048 | 06 Jan 13:07 | Harbour Lane | BM | Reserved 170 pcs of WB-500 water bladders for order 20255, ships next week.
L049 | 06 Jan 13:45 | Harbour Lane | CS | Supplier dropped off three cases of WB-500.
L050 | 06 Jan 14:44 | Harbour Lane | AL | Correction to L044: the quantity should be 2 cases, not 4 cases.
L051 | 06 Jan 15:26 | Harbour Lane | BM | 2 pieces of RP-30 found damaged on the shelf, written off.
L052 | 06 Jan 15:46 | Kiln Road | CS | Correction to L042: the quantity should be 48 pieces, not 57 pieces.
L053 | 06 Jan 16:33 | Kiln Road | CS | Picked and dispatched eight cases of trail mugs (TM-350) for order 20637.
L054 | 06 Jan 16:53 | Kiln Road | BM | Supplier says the next delivery of TM-350 will be 178 pieces, date to be confirmed.
L055 | 07 Jan 07:28 | Harbour Lane | BM | Wrote off 3 pcs of SL-MAT sleeping mats, crushed packaging.
L056 | 07 Jan 07:54 | Harbour Lane | BM | Supplier dropped off 3 cases of SL-MAT sleeping mats.
L057 | 07 Jan 08:15 | Kiln Road | AL | Customer return, 3 pieces of TP-BND tent peg bundles. Used, binned, nothing goes back into stock.
L058 | 07 Jan 08:52 | Kiln Road | BM | Quote sent to a customer for 106 TP-BND. Nothing picked yet.
L059 | 07 Jan 09:07 | Kiln Road | BM | L053 is void. That order was cancelled and the goods never left.
L060 | 07 Jan 09:47 | Harbour Lane | BM | 1 case of TP-BND tent peg bundles sent across to Kiln Road to cover their orders.
L061 | 07 Jan 09:55 | Kiln Road | BM | Purchase order raised for 14 cases of TM-350 trail mugs. Not delivered yet.
L062 | 07 Jan 10:23 | Kiln Road | AL | Cycle count WB-500: 862 pieces on the shelf.
L063 | 07 Jan 10:43 | Kiln Road | BM | Sent out 3 x hydration bottles (HB-1L), order 20660.
L064 | 07 Jan 11:47 | Kiln Road | CS | Customer asked whether we can do 224 TM-350 by Friday. Told them we would check.
L065 | 07 Jan 12:45 | Kiln Road | AL | 4 pcs of HL-200 headlamps found damaged on the shelf, written off.
L066 | 07 Jan 13:24 | Harbour Lane | CS | 7 pcs of WB-500 water bladders came back unopened from order 20245, put back into stock.
L067 | 07 Jan 13:43 | Kiln Road | BM | Correction to L063: the quantity should be 6 units, not 3 x.
L068 | 07 Jan 13:51 | Harbour Lane | AL | Scrapped 5 pieces of SL-MAT sleeping mats after a forklift knock.
L069 | 07 Jan 14:32 | Harbour Lane | CS | Order 20773 left the building: twelve cases of TP-BND tent peg bundles.
L070 | 07 Jan 15:09 | Kiln Road | BM | Shipped 8 cases of rope coils (RP-30) to order 20972.
L071 | 07 Jan 15:13 | Kiln Road | BM | Delivery arrived, 20 pcs of CK-SET put away.
L072 | 07 Jan 15:50 | Harbour Lane | DT | Counted FA-KIT: 303 pieces.
L073 | 07 Jan 16:46 | Kiln Road | DT | Scrapped 3 units of DS-20 after a forklift knock.
L074 | 08 Jan 07:52 | Harbour Lane | DT | Counted CM-STV camp stoves: 158 pieces.
L075 | 08 Jan 08:35 | Harbour Lane | DT | Note: shelf label for SL-MAT replaced.
L076 | 08 Jan 09:05 | Kiln Road | DT | Reserved 276 pcs of gaiter pairs (GT-PR) for order 20213, ships next week.
L077 | 08 Jan 09:56 | Harbour Lane | DT | Order 20748 left the building: 10 x RP-30.
L078 | 08 Jan 11:00 | Harbour Lane | BM | Sent out 66 pieces of gaiter pairs (GT-PR), order 20371.
L079 | 08 Jan 11:09 | Kiln Road | BM | Order 20403 left the building: 41 x headlamps (HL-200).
L080 | 08 Jan 11:37 | Harbour Lane | CS | Customer return, 5 pcs of TP-BND. Used, binned, nothing goes back into stock.
L081 | 08 Jan 11:52 | Harbour Lane | CS | Supplier dropped off 24 x WB-500 water bladders.
L082 | 08 Jan 12:28 | Harbour Lane | AL | Cycle count GT-PR: 564 pieces on the shelf.
L083 | 08 Jan 12:37 | Kiln Road | BM | 4 pcs of HB-1L came back unopened from order 20299, put back into stock.
L084 | 08 Jan 13:04 | Harbour Lane | AL | Order 20146 left the building: 34 x HB-1L.
L085 | 08 Jan 13:46 | Kiln Road | DT | Moved eleven cases of CK-SET from Kiln Road to Harbour Lane.
L086 | 08 Jan 13:53 | Kiln Road | BM | 2 x CM-STV found damaged on the shelf, written off.
L087 | 08 Jan 14:27 | Harbour Lane | DT | Sent out 56 pcs of FA-KIT, order 20603.
L088 | 08 Jan 15:11 | Harbour Lane | BM | Supplier says the next delivery of CM-STV will be 248 pieces, date to be confirmed.
L089 | 08 Jan 15:48 | Harbour Lane | CS | Counted HB-1L: 385 pieces.
L090 | 08 Jan 16:19 | Kiln Road | CS | Picked and dispatched 13 cases of FA-KIT for order 20703.
L091 | 11 Jan 07:13 | Harbour Lane | DT | Return from order 20976: 9 pieces of water bladders (WB-500), checked and back on the shelf.
L092 | 11 Jan 07:38 | Harbour Lane | AL | Supplier dropped off 13 cases of WB-500 water bladders.
L093 | 11 Jan 08:38 | Kiln Road | CS | Picked and dispatched four cases of TP-BND for order 20928.
L094 | 11 Jan 09:00 | Kiln Road | AL | Goods in: 87 units of CM-STV. Checked against the delivery note.
L095 | 11 Jan 09:33 | Kiln Road | BM | 3 x CK-SET found damaged on the shelf, written off.
L096 | 11 Jan 10:04 | Harbour Lane | DT | Return from order 20758: 2 pieces of HB-1L, damaged, not restocked.
L097 | 11 Jan 11:00 | Harbour Lane | AL | Customer return, 6 pieces of WB-500. Good condition, restocked.
L098 | 11 Jan 11:30 | Harbour Lane | CS | Return from order 20246: 7 x DS-20, checked and back on the shelf.
L099 | 11 Jan 11:37 | Kiln Road | DT | Moved 63 pcs of HB-1L from Kiln Road to Harbour Lane.
L100 | 11 Jan 11:48 | Kiln Road | AL | Sent out 5 cases of tent peg bundles (TP-BND), order 20703.
L101 | 11 Jan 11:52 | Kiln Road | DT | Return from order 20769: 8 units of TM-350, checked and back on the shelf.
L102 | 11 Jan 12:01 | Kiln Road | BM | Picked and dispatched 11 pieces of FA-KIT for order 20470.
L103 | 11 Jan 12:18 | Kiln Road | CS | Return from order 20758: 8 pieces of camp cutlery sets (CK-SET), checked and back on the shelf.
L104 | 11 Jan 12:57 | Kiln Road | CS | Wrote off 3 x WB-500, crushed packaging.
L105 | 11 Jan 13:52 | Kiln Road | DT | Note: shelf label for CK-SET replaced.
L106 | 11 Jan 13:58 | Kiln Road | CS | Quote sent to a customer for 167 GT-PR. Nothing picked yet.
L107 | 11 Jan 14:52 | Kiln Road | BM | Scrapped 2 x HL-200 headlamps after a forklift knock.
L108 | 11 Jan 14:58 | Harbour Lane | DT | 66 units of TP-BND tent peg bundles sent across to Kiln Road to cover their orders.
L109 | 11 Jan 15:29 | Kiln Road | DT | Shipped 59 pcs of hydration bottles (HB-1L) to order 20981.
L110 | 11 Jan 15:46 | Kiln Road | AL | Return from order 20417: 2 units of HB-1L, damaged, not restocked.
L111 | 11 Jan 15:51 | Kiln Road | AL | Picked and dispatched 4 cases of SL-MAT sleeping mats for order 20254.
L112 | 11 Jan 16:24 | Kiln Road | CS | Supplier dropped off 77 pieces of FA-KIT.
L113 | 11 Jan 16:59 | Harbour Lane | CS | Counted HB-1L: 448 pieces.
L114 | 12 Jan 07:47 | Harbour Lane | BM | Delivery arrived, 8 cases of GT-PR put away.
L115 | 12 Jan 08:28 | Harbour Lane | BM | Stock count, CK-SET camp cutlery sets. 811 pieces counted.
L116 | 12 Jan 08:39 | Kiln Road | CS | Sent out 47 x rope coils (RP-30), order 20417.
L117 | 12 Jan 09:04 | Harbour Lane | CS | Customer return, 4 x DS-20 dry sacks. Used, binned, nothing goes back into stock.
L118 | 12 Jan 09:25 | Kiln Road | AL | Delivery arrived, 21 pieces of CM-STV put away.
L119 | 12 Jan 10:27 | Kiln Road | CS | Quote sent to a customer for 220 HL-200. Nothing picked yet.
L120 | 12 Jan 10:50 | Harbour Lane | AL | Return from order 20147: 5 pcs of HL-200, checked and back on the shelf.
L121 | 12 Jan 11:09 | Kiln Road | AL | 4 pieces of CM-STV came back broken from order 20824, disposed of.
L122 | 12 Jan 11:34 | Harbour Lane | CS | Order 20632 left the building: 11 cases of WB-500.
L123 | 12 Jan 12:09 | Harbour Lane | BM | Counted WB-500: 342 pieces.
L124 | 12 Jan 12:41 | Harbour Lane | BM | Purchase order raised for 21 cases of CK-SET. Not delivered yet.
L125 | 12 Jan 13:44 | Kiln Road | CS | Wrote off 6 units of sleeping mats (SL-MAT), crushed packaging.
L126 | 12 Jan 13:58 | Kiln Road | AL | Supplier dropped off 13 cases of RP-30 rope coils.
L127 | 12 Jan 14:57 | Harbour Lane | CS | Order 20883 left the building: 13 cases of CK-SET camp cutlery sets.
L128 | 12 Jan 15:26 | Harbour Lane | CS | Cycle count FA-KIT: 244 pieces on the shelf.
L129 | 12 Jan 15:38 | Harbour Lane | AL | Shipped 61 x GT-PR to order 20719.
L130 | 12 Jan 16:24 | Harbour Lane | CS | Quote sent to a customer for 277 TM-350. Nothing picked yet.
L131 | 12 Jan 16:28 | Harbour Lane | AL | Picked and dispatched 54 pieces of WB-500 for order 20714.
L132 | 12 Jan 16:31 | Kiln Road | AL | Customer asked whether we can do 28 WB-500 by Friday. Told them we would check.
L133 | 13 Jan 07:34 | Harbour Lane | AL | Customer return, 4 pcs of tent peg bundles (TP-BND). Good condition, restocked.
L134 | 13 Jan 08:18 | Kiln Road | DT | 23 x first aid kits (FA-KIT) sent across to Harbour Lane to cover their orders.
L135 | 13 Jan 08:31 | Harbour Lane | AL | 3 x HB-1L hydration bottles found damaged on the shelf, written off.
L136 | 13 Jan 08:44 | Harbour Lane | DT | Reserved 124 pcs of DS-20 for order 20517, ships next week.
L137 | 13 Jan 09:40 | Kiln Road | DT | Order 20124 left the building: 57 pieces of CK-SET camp cutlery sets.
L138 | 13 Jan 10:36 | Harbour Lane | BM | Supplier dropped off 1 case of RP-30.
L139 | 13 Jan 11:00 | Harbour Lane | AL | Order 20913 left the building: 4 cases of HL-200.
L140 | 13 Jan 11:55 | Kiln Road | CS | Reserved 90 pcs of TM-350 trail mugs for order 20848, ships next week.
L141 | 13 Jan 12:22 | Kiln Road | BM | 3 pieces of CK-SET came back broken from order 20387, disposed of.
L142 | 13 Jan 12:42 | Kiln Road | DT | Quote sent to a customer for 118 SL-MAT. Nothing picked yet.
L143 | 13 Jan 13:38 | Harbour Lane | AL | Wrote off 1 pieces of HB-1L, crushed packaging.
L144 | 13 Jan 14:27 | Kiln Road | BM | Customer return, 3 units of headlamps (HL-200). Used, binned, nothing goes back into stock.
L145 | 13 Jan 15:31 | Kiln Road | CS | Return from order 20515: 7 x HL-200 headlamps, damaged, not restocked.
L146 | 13 Jan 16:04 | Kiln Road | AL | Purchase order raised for 13 cases of CK-SET camp cutlery sets. Not delivered yet.
L147 | 13 Jan 16:44 | Kiln Road | BM | Supplier dropped off six cases of HL-200 headlamps.
L148 | 14 Jan 07:37 | Harbour Lane | BM | Picked and dispatched 3 pcs of CK-SET camp cutlery sets for order 20643.
L149 | 14 Jan 08:41 | Harbour Lane | DT | Supplier says the next delivery of camp stoves (CM-STV) will be 78 pieces, date to be confirmed.
L150 | 14 Jan 09:25 | Harbour Lane | CS | Delivery arrived, 67 pieces of TM-350 put away.
L151 | 14 Jan 09:44 | Harbour Lane | AL | Order 20700 left the building: 5 cases of DS-20.
L152 | 14 Jan 10:38 | Kiln Road | CS | Customer asked whether we can do 281 HB-1L by Friday. Told them we would check.
L153 | 14 Jan 11:37 | Harbour Lane | BM | Shipped 31 units of SL-MAT to order 20196.
L154 | 14 Jan 12:28 | Kiln Road | DT | Supplier dropped off two cases of first aid kits (FA-KIT).
L155 | 14 Jan 13:30 | Harbour Lane | DT | Reserved 19 pcs of CK-SET for order 20424, ships next week.
L156 | 14 Jan 14:26 | Harbour Lane | BM | Purchase order raised for 24 cases of DS-20. Not delivered yet.
L157 | 14 Jan 14:44 | Harbour Lane | AL | 72 pieces of rope coils (RP-30) sent across to Kiln Road to cover their orders.
L158 | 14 Jan 15:38 | Kiln Road | AL | Goods in: 2 cases of sleeping mats (SL-MAT). Checked against the delivery note.
L159 | 14 Jan 16:19 | Kiln Road | AL | Counted DS-20 dry sacks: 1502 pieces.
L160 | 14 Jan 16:30 | Harbour Lane | DT | Return from order 20310: 8 pcs of CM-STV, checked and back on the shelf.
L161 | 15 Jan 07:44 | Harbour Lane | AL | Shipped 3 cases of HB-1L to order 20269.
L162 | 15 Jan 08:10 | Harbour Lane | BM | Return from order 20965: 2 x CM-STV camp stoves, damaged, not restocked.
L163 | 15 Jan 08:29 | Harbour Lane | CS | Sent out five cases of CK-SET camp cutlery sets, order 20652.
L164 | 15 Jan 08:42 | Harbour Lane | BM | L158 was booked at the wrong site. It happened at Harbour Lane.
L165 | 15 Jan 08:49 | Kiln Road | CS | Sent out 68 pcs of WB-500, order 20253.
L166 | 15 Jan 09:51 | Kiln Road | AL | Stock count, FA-KIT. 399 pieces counted.
L167 | 15 Jan 09:56 | Harbour Lane | DT | Please ignore L161: entered by mistake, nothing was shipped.
L168 | 15 Jan 10:57 | Harbour Lane | CS | Note: shelf label for TP-BND replaced.
L169 | 15 Jan 11:12 | Harbour Lane | AL | Order 20485 left the building: 69 pcs of water bladders (WB-500).
L170 | 15 Jan 11:31 | Harbour Lane | CS | Transfer to Kiln Road: 39 pieces of first aid kits (FA-KIT) loaded on the van.
L171 | 15 Jan 11:53 | Kiln Road | BM | Supplier dropped off 68 pieces of RP-30.
L172 | 15 Jan 12:47 | Kiln Road | BM | Cycle count CK-SET: 895 pieces on the shelf.
L173 | 15 Jan 13:21 | Harbour Lane | AL | 4 x HL-200 found damaged on the shelf, written off.
L174 | 15 Jan 14:06 | Kiln Road | BM | Order 20314 left the building: nine cases of sleeping mats (SL-MAT).
L175 | 15 Jan 15:08 | Harbour Lane | DT | Sent out 34 units of WB-500, order 20430.
L176 | 15 Jan 15:27 | Harbour Lane | AL | Picked and dispatched 56 units of GT-PR for order 20416.
L177 | 15 Jan 15:43 | Kiln Road | BM | Purchase order raised for 25 cases of tent peg bundles (TP-BND). Not delivered yet.
L178 | 15 Jan 16:15 | Harbour Lane | AL | Customer return, 4 pcs of DS-20. Good condition, restocked.
L179 | 15 Jan 16:45 | Harbour Lane | DT | Shipped 81 pieces of WB-500 to order 20542.
L180 | 18 Jan 07:49 | Kiln Road | CS | Wrote off 6 pieces of GT-PR, crushed packaging.
L181 | 18 Jan 08:05 | Harbour Lane | CS | Moved 43 pieces of FA-KIT from Harbour Lane to Kiln Road.
L182 | 18 Jan 09:00 | Kiln Road | BM | Supplier says the next delivery of DS-20 dry sacks will be 18 pieces, date to be confirmed.
L183 | 18 Jan 09:27 | Kiln Road | AL | Picked and dispatched 54 pieces of HB-1L hydration bottles for order 20570.
L184 | 18 Jan 10:14 | Harbour Lane | AL | Sent out 9 cases of RP-30, order 20151.
L185 | 18 Jan 10:27 | Kiln Road | DT | Picked and dispatched 30 pcs of tent peg bundles (TP-BND) for order 20427.
L186 | 18 Jan 10:37 | Harbour Lane | BM | 78 x TM-350 sent across to Kiln Road to cover their orders.
L187 | 18 Jan 11:24 | Kiln Road | BM | Received two cases of TP-BND tent peg bundles from supplier, PO 5747.
L188 | 18 Jan 12:26 | Harbour Lane | AL | Stock count, TM-350 trail mugs. 818 pieces counted.
L189 | 18 Jan 12:34 | Harbour Lane | CS | Reserved 146 pcs of GT-PR for order 20788, ships next week.
L190 | 18 Jan 12:42 | Kiln Road | AL | Order 20985 left the building: 12 pieces of sleeping mats (SL-MAT).
L191 | 18 Jan 13:28 | Kiln Road | BM | Picked and dispatched 5 cases of DS-20 dry sacks for order 20131.
L192 | 18 Jan 13:35 | Kiln Road | BM | Picked and dispatched 1 case of TM-350 for order 20534.
L193 | 18 Jan 14:31 | Kiln Road | CS | Order 20928 left the building: 64 units of gaiter pairs (GT-PR).
L194 | 18 Jan 14:37 | Kiln Road | CS | Order 20814 left the building: 7 pieces of CK-SET.
L195 | 18 Jan 15:30 | Harbour Lane | CS | Supplier dropped off 90 pieces of CM-STV.
L196 | 18 Jan 16:27 | Kiln Road | AL | Sent out eleven cases of CM-STV camp stoves, order 20965.
L197 | 19 Jan 07:15 | Kiln Road | AL | Goods in: 21 pieces of SL-MAT sleeping mats. Checked against the delivery note.
L198 | 19 Jan 07:20 | Harbour Lane | BM | Return from order 20223: 6 pieces of TM-350, damaged, not restocked.
L199 | 19 Jan 07:42 | Kiln Road | CS | 6 units of hydration bottles (HB-1L) came back unopened from order 20395, put back into stock.
L200 | 19 Jan 08:12 | Kiln Road | BM | Supplier dropped off 11 cases of TM-350.
L201 | 19 Jan 08:42 | Harbour Lane | DT | Customer return, 7 pcs of SL-MAT sleeping mats. Good condition, restocked.
L202 | 19 Jan 09:36 | Harbour Lane | DT | 5 pieces of CM-STV camp stoves came back unopened from order 20595, put back into stock.
L203 | 19 Jan 09:53 | Harbour Lane | DT | Moved 72 x HB-1L hydration bottles from Harbour Lane to Kiln Road.
L204 | 19 Jan 10:42 | Kiln Road | BM | Wrote off 2 x SL-MAT, crushed packaging.
L205 | 19 Jan 10:57 | Kiln Road | DT | Nine cases of CM-STV sent across to Harbour Lane to cover their orders.
L206 | 19 Jan 11:56 | Kiln Road | DT | Order 20796 left the building: 39 pcs of TM-350.
L207 | 19 Jan 12:22 | Harbour Lane | AL | 3 units of FA-KIT found damaged on the shelf, written off.
L208 | 19 Jan 12:44 | Kiln Road | AL | Supplier dropped off 13 cases of HB-1L.
L209 | 19 Jan 12:58 | Harbour Lane | AL | Return from order 20780: 2 pcs of RP-30, damaged, not restocked.
L210 | 19 Jan 13:08 | Harbour Lane | BM | Counted trail mugs (TM-350): 818 pieces.
L211 | 19 Jan 14:10 | Harbour Lane | CS | Received 1 case of DS-20 from supplier, PO 5212.
L212 | 19 Jan 14:23 | Kiln Road | BM | Sent out 28 pcs of HL-200, order 20542.
L213 | 19 Jan 15:21 | Harbour Lane | BM | Supplier dropped off 4 cases of GT-PR.
L214 | 19 Jan 16:08 | Harbour Lane | BM | Moved one case of FA-KIT first aid kits from Harbour Lane to Kiln Road.
L215 | 19 Jan 16:52 | Kiln Road | BM | Customer asked whether we can do 105 HB-1L by Friday. Told them we would check.
L216 | 20 Jan 07:55 | Harbour Lane | AL | Shipped 8 cases of CK-SET to order 20923.
L217 | 20 Jan 08:51 | Kiln Road | DT | Supplier dropped off 36 units of WB-500.
L218 | 20 Jan 09:39 | Kiln Road | DT | Return from order 20274: 9 pieces of HL-200 headlamps, checked and back on the shelf.
L219 | 20 Jan 09:57 | Kiln Road | AL | Transfer to Harbour Lane: 14 pcs of dry sacks (DS-20) loaded on the van.
L220 | 20 Jan 10:30 | Harbour Lane | DT | Transfer to Kiln Road: 5 pieces of CK-SET loaded on the van.
L221 | 20 Jan 11:21 | Harbour Lane | AL | Scrapped 3 pieces of TP-BND after a forklift knock.
L222 | 20 Jan 12:18 | Harbour Lane | AL | Picked and dispatched 12 cases of TM-350 trail mugs for order 20421.
L223 | 20 Jan 12:54 | Harbour Lane | AL | Supplier dropped off 59 units of GT-PR gaiter pairs.
L224 | 20 Jan 13:14 | Kiln Road | CS | Received 4 cases of GT-PR gaiter pairs from supplier, PO 5977.
L225 | 20 Jan 13:54 | Harbour Lane | AL | Purchase order raised for 28 cases of TM-350 trail mugs. Not delivered yet.
L226 | 20 Jan 14:43 | Kiln Road | AL | Purchase order raised for 15 cases of HB-1L hydration bottles. Not delivered yet.
L227 | 20 Jan 15:21 | Kiln Road | BM | Picked and dispatched 2 x FA-KIT for order 20662.
L228 | 20 Jan 15:55 | Harbour Lane | CS | Wrote off 2 pieces of TP-BND, crushed packaging.
L229 | 20 Jan 16:59 | Kiln Road | DT | 6 units of tent peg bundles (TP-BND) came back unopened from order 20267, put back into stock.
L230 | 21 Jan 07:15 | Harbour Lane | CS | Correction to L223: the quantity should be 56 pcs, not 59 units.
L231 | 21 Jan 07:45 | Harbour Lane | AL | Order 20843 left the building: 2 cases of HB-1L.
L232 | 21 Jan 08:38 | Kiln Road | CS | Reserved 194 pcs of CM-STV camp stoves for order 20865, ships next week.
L233 | 21 Jan 09:05 | Kiln Road | BM | Shipped 73 units of FA-KIT to order 20748.
L234 | 21 Jan 09:36 | Harbour Lane | DT | Supplier says the next delivery of rope coils (RP-30) will be 267 pieces, date to be confirmed.
L235 | 21 Jan 10:32 | Kiln Road | BM | Counted TP-BND: 696 pieces.
L236 | 21 Jan 11:07 | Harbour Lane | DT | Shipped seven cases of GT-PR gaiter pairs to order 20221.
L237 | 21 Jan 11:42 | Harbour Lane | DT | Shipped 2 cases of tent peg bundles (TP-BND) to order 20515.
L238 | 21 Jan 12:11 | Harbour Lane | BM | Note: shelf label for TM-350 replaced.
L239 | 21 Jan 12:58 | Harbour Lane | BM | Shipped 6 cases of headlamps (HL-200) to order 20938.
L240 | 21 Jan 13:59 | Kiln Road | DT | Sent out 17 pieces of tent peg bundles (TP-BND), order 20361.
L241 | 21 Jan 14:40 | Kiln Road | CS | Quote sent to a customer for 134 SL-MAT. Nothing picked yet.
L242 | 21 Jan 15:44 | Kiln Road | BM | Scrapped 5 pcs of HL-200 after a forklift knock.
L243 | 21 Jan 16:00 | Harbour Lane | CS | L237 has the wrong product code. Should be CM-STV instead of TP-BND, same quantity.
L244 | 21 Jan 16:43 | Kiln Road | DT | Order 20850 left the building: 13 cases of camp cutlery sets (CK-SET).
L245 | 21 Jan 16:56 | Harbour Lane | BM | L233 was booked at the wrong site. It happened at Harbour Lane.
L246 | 22 Jan 07:53 | Kiln Road | CS | Transfer to Harbour Lane: three cases of DS-20 loaded on the van.
L247 | 22 Jan 08:14 | Kiln Road | BM | 2 units of gaiter pairs (GT-PR) found damaged on the shelf, written off.
L248 | 22 Jan 09:05 | Kiln Road | AL | Customer return, 9 x FA-KIT first aid kits. Used, binned, nothing goes back into stock.
L249 | 22 Jan 09:52 | Harbour Lane | CS | Shipped 20 units of HL-200 to order 20630.
L250 | 22 Jan 10:19 | Kiln Road | BM | Supplier says the next delivery of DS-20 dry sacks will be 160 pieces, date to be confirmed.
L251 | 22 Jan 10:56 | Kiln Road | AL | Picked and dispatched 3 cases of TP-BND for order 20186.
L252 | 22 Jan 11:02 | Harbour Lane | AL | 3 units of trail mugs (TM-350) found damaged on the shelf, written off.
L253 | 22 Jan 11:34 | Kiln Road | CS | Shipped 9 units of tent peg bundles (TP-BND) to order 20970.
L254 | 22 Jan 12:00 | Harbour Lane | CS | Received 4 cases of CM-STV from supplier, PO 5712.
L255 | 22 Jan 12:37 | Harbour Lane | AL | L247 was booked at the wrong site. It happened at Harbour Lane.
L256 | 22 Jan 13:26 | Harbour Lane | DT | Quote sent to a customer for 54 TP-BND. Nothing picked yet.
L257 | 22 Jan 14:11 | Harbour Lane | AL | Wrote off 3 units of HB-1L, crushed packaging.
L258 | 22 Jan 14:21 | Harbour Lane | CS | Order 20126 left the building: 27 units of TM-350.
L259 | 22 Jan 15:24 | Harbour Lane | CS | Supplier dropped off 1 case of TP-BND.
L260 | 22 Jan 16:23 | Kiln Road | BM | Transfer to Harbour Lane: 1 case of sleeping mats (SL-MAT) loaded on the van.
L261 | 25 Jan 07:55 | Harbour Lane | AL | Stock count, CM-STV. 304 pieces counted.
L262 | 25 Jan 08:43 | Harbour Lane | AL | Delivery arrived, 6 cases of TP-BND put away.
L263 | 25 Jan 09:06 | Kiln Road | CS | Note: shelf label for SL-MAT replaced.
L264 | 25 Jan 09:50 | Harbour Lane | DT | Customer return, 1 units of TM-350. Used, binned, nothing goes back into stock.
L265 | 25 Jan 09:53 | Harbour Lane | CS | Delivery arrived, 67 x hydration bottles (HB-1L) put away.
L266 | 25 Jan 10:39 | Harbour Lane | AL | Picked and dispatched one case of FA-KIT for order 20452.
L267 | 25 Jan 10:42 | Kiln Road | BM | Supplier says the next delivery of WB-500 will be 175 pieces, date to be confirmed.
L268 | 25 Jan 11:08 | Harbour Lane | BM | Shipped seven cases of trail mugs (TM-350) to order 20612.
L269 | 25 Jan 11:45 | Kiln Road | BM | Order 20351 left the building: 52 pieces of CM-STV.
L270 | 25 Jan 12:24 | Kiln Road | CS | Order 20687 left the building: 39 x TM-350.
L271 | 25 Jan 13:14 | Kiln Road | BM | Shipped 42 pcs of TM-350 trail mugs to order 20158.
L272 | 25 Jan 14:12 | Harbour Lane | BM | Moved 4 cases of RP-30 from Harbour Lane to Kiln Road.
L273 | 25 Jan 15:02 | Harbour Lane | AL | Cycle count HL-200: 176 pieces on the shelf.
L274 | 25 Jan 15:20 | Harbour Lane | AL | Note: shelf label for HL-200 replaced.
L275 | 25 Jan 15:33 | Harbour Lane | BM | 3 units of CK-SET came back unopened from order 20404, put back into stock.
L276 | 25 Jan 16:13 | Harbour Lane | DT | Cycle count RP-30: 339 pieces on the shelf.
L277 | 25 Jan 16:32 | Kiln Road | AL | Order 20347 left the building: 44 pcs of TM-350.
L278 | 26 Jan 07:44 | Harbour Lane | DT | Reserved 84 pcs of hydration bottles (HB-1L) for order 20623, ships next week.
L279 | 26 Jan 08:09 | Harbour Lane | BM | 2 pieces of GT-PR came back unopened from order 20777, put back into stock.
L280 | 26 Jan 09:11 | Kiln Road | BM | Sent out 31 cases of WB-500, order 20603.
L281 | 26 Jan 10:13 | Harbour Lane | BM | Delivery arrived, 49 x CM-STV put away.
L282 | 26 Jan 11:15 | Harbour Lane | BM | Transfer to Kiln Road: 73 pieces of DS-20 loaded on the van.
L283 | 26 Jan 11:21 | Harbour Lane | AL | Scrapped 1 pcs of RP-30 after a forklift knock.
L284 | 26 Jan 11:52 | Kiln Road | DT | 5 pieces of CM-STV camp stoves came back unopened from order 20121, put back into stock.
L285 | 26 Jan 12:32 | Harbour Lane | BM | Return from order 20125: 1 pcs of camp cutlery sets (CK-SET), damaged, not restocked.
L286 | 26 Jan 13:16 | Kiln Road | CS | 4 units of CK-SET camp cutlery sets came back broken from order 20396, disposed of.
L287 | 26 Jan 14:07 | Kiln Road | CS | 3 x sleeping mats (SL-MAT) found damaged on the shelf, written off.
L288 | 26 Jan 14:54 | Harbour Lane | CS | Correction to L281: the quantity should be 39 units, not 49 pcs.
L289 | 26 Jan 15:33 | Harbour Lane | CS | Order 20337 left the building: twelve cases of SL-MAT.
L290 | 26 Jan 15:54 | Harbour Lane | AL | Delivery arrived, 1 case of gaiter pairs (GT-PR) put away.
L291 | 26 Jan 16:31 | Kiln Road | BM | Correction to L280: the quantity should be 13 cases, not 31 cases.
L292 | 26 Jan 16:47 | Harbour Lane | CS | Quote sent to a customer for 175 SL-MAT. Nothing picked yet.
L293 | 27 Jan 07:33 | Harbour Lane | BM | Goods in: 6 cases of tent peg bundles (TP-BND). Checked against the delivery note.
L294 | 27 Jan 08:31 | Kiln Road | AL | Return from order 20203: 1 x CM-STV camp stoves, damaged, not restocked.
L295 | 27 Jan 09:32 | Harbour Lane | AL | Customer return, 3 pcs of gaiter pairs (GT-PR). Good condition, restocked.
L296 | 27 Jan 09:42 | Kiln Road | CS | Reserved 190 pcs of rope coils (RP-30) for order 20748, ships next week.
L297 | 27 Jan 10:41 | Harbour Lane | BM | Return from order 20951: 3 units of first aid kits (FA-KIT), damaged, not restocked.
L298 | 27 Jan 11:33 | Kiln Road | AL | Received 80 units of FA-KIT from supplier, PO 5125.
L299 | 27 Jan 11:40 | Kiln Road | BM | Return from order 20941: 5 pcs of first aid kits (FA-KIT), damaged, not restocked.
L300 | 27 Jan 12:40 | Harbour Lane | CS | Stock count, WB-500. 104 pieces counted.
L301 | 27 Jan 12:51 | Kiln Road | BM | Customer asked whether we can do 178 GT-PR by Friday. Told them we would check.
L302 | 27 Jan 13:22 | Kiln Road | DT | Picked and dispatched 13 cases of HL-200 for order 20337.
L303 | 27 Jan 13:51 | Harbour Lane | BM | Sent out 77 units of rope coils (RP-30), order 20542.
L304 | 27 Jan 14:49 | Kiln Road | AL | Moved 4 cases of TM-350 trail mugs from Kiln Road to Harbour Lane.
L305 | 27 Jan 15:11 | Harbour Lane | AL | Shipped 70 units of TP-BND tent peg bundles to order 20720.
L306 | 27 Jan 15:39 | Kiln Road | AL | Stock count, hydration bottles (HB-1L). 596 pieces counted.
L307 | 27 Jan 16:36 | Kiln Road | AL | Customer return, 9 units of WB-500. Good condition, restocked.
L308 | 27 Jan 16:45 | Harbour Lane | CS | Purchase order raised for 17 cases of HL-200. Not delivered yet.
L309 | 28 Jan 07:05 | Kiln Road | CS | Wrote off 2 units of tent peg bundles (TP-BND), crushed packaging.
L310 | 28 Jan 07:49 | Kiln Road | BM | Sent out 28 pieces of DS-20 dry sacks, order 20410.
L311 | 28 Jan 08:23 | Kiln Road | CS | Customer asked whether we can do 296 WB-500 by Friday. Told them we would check.
L312 | 28 Jan 08:50 | Kiln Road | DT | Delivery arrived, six cases of CM-STV camp stoves put away.
L313 | 28 Jan 09:48 | Kiln Road | CS | Sent out 13 cases of GT-PR, order 20560.
L314 | 28 Jan 10:39 | Kiln Road | DT | Customer asked whether we can do 38 DS-20 by Friday. Told them we would check.
L315 | 28 Jan 11:28 | Kiln Road | BM | Received 7 cases of rope coils (RP-30) from supplier, PO 5149.
L316 | 28 Jan 12:31 | Kiln Road | CS | Customer return, 7 pcs of TM-350. Used, binned, nothing goes back into stock.
L317 | 28 Jan 13:26 | Harbour Lane | DT | Transfer to Kiln Road: 8 cases of TP-BND loaded on the van.
L318 | 28 Jan 14:20 | Kiln Road | AL | Supplier dropped off 73 pcs of sleeping mats (SL-MAT).
L319 | 28 Jan 14:39 | Harbour Lane | AL | Customer return, 1 pieces of SL-MAT. Used, binned, nothing goes back into stock.
L320 | 28 Jan 15:26 | Harbour Lane | BM | Shipped ten cases of headlamps (HL-200) to order 20722.
L321 | 28 Jan 16:12 | Harbour Lane | AL | Reserved 57 pcs of first aid kits (FA-KIT) for order 20215, ships next week.
L322 | 28 Jan 16:21 | Kiln Road | AL | Goods in: 63 units of TP-BND. Checked against the delivery note.
L323 | 29 Jan 07:27 | Kiln Road | DT | Shipped 3 cases of HL-200 to order 20902.
L324 | 29 Jan 08:15 | Kiln Road | BM | Picked and dispatched 73 x hydration bottles (HB-1L) for order 20295.
L325 | 29 Jan 08:24 | Kiln Road | BM | L322 was keyed wrong. It was 61 units, not 63 pieces.
L326 | 29 Jan 09:12 | Kiln Road | AL | Picked and dispatched 6 cases of HL-200 for order 20443.
L327 | 29 Jan 10:15 | Kiln Road | BM | Reserved 19 pcs of CM-STV camp stoves for order 20552, ships next week.
L328 | 29 Jan 11:11 | Harbour Lane | CS | 4 x RP-30 rope coils found damaged on the shelf, written off.
L329 | 29 Jan 11:43 | Kiln Road | AL | Purchase order raised for 11 cases of SL-MAT sleeping mats. Not delivered yet.
L330 | 29 Jan 11:47 | Harbour Lane | DT | Shipped 15 x HL-200 headlamps to order 20951.
L331 | 29 Jan 12:11 | Kiln Road | CS | Sent out 89 x RP-30, order 20560.
L332 | 29 Jan 12:42 | Harbour Lane | CS | 4 pcs of CM-STV found damaged on the shelf, written off.
L333 | 29 Jan 13:33 | Kiln Road | DT | Note: shelf label for TP-BND replaced.
L334 | 29 Jan 14:26 | Kiln Road | CS | Received eleven cases of TM-350 from supplier, PO 5796.
L335 | 29 Jan 15:28 | Kiln Road | AL | Order 20808 left the building: 13 cases of sleeping mats (SL-MAT).
L336 | 29 Jan 15:38 | Kiln Road | BM | Picked and dispatched 11 cases of camp stoves (CM-STV) for order 20520.
L337 | 29 Jan 15:49 | Harbour Lane | DT | Order 20458 left the building: 9 cases of TM-350 trail mugs.
L338 | 29 Jan 16:11 | Kiln Road | BM | L334 has the wrong product code. Should be DS-20 instead of TM-350, same quantity.
L339 | 29 Jan 16:45 | Harbour Lane | AL | 2 pieces of SL-MAT found damaged on the shelf, written off.
L340 | 01 Feb 07:41 | Harbour Lane | BM | Customer return, 8 units of DS-20. Used, binned, nothing goes back into stock.
L341 | 01 Feb 08:27 | Kiln Road | BM | Order 20867 left the building: 7 cases of CK-SET.
L342 | 01 Feb 09:30 | Harbour Lane | BM | Order 20920 left the building: 47 x hydration bottles (HB-1L).
L343 | 01 Feb 10:25 | Harbour Lane | DT | 4 pieces of SL-MAT came back unopened from order 20204, put back into stock.
L344 | 01 Feb 10:28 | Harbour Lane | CS | Note: shelf label for RP-30 replaced.
L345 | 01 Feb 11:02 | Kiln Road | DT | Picked and dispatched 54 pcs of FA-KIT first aid kits for order 20101.
L346 | 01 Feb 11:36 | Harbour Lane | CS | L337 was keyed wrong. It was 6 cases, not 9 cases.
L347 | 01 Feb 11:51 | Harbour Lane | CS | Quote sent to a customer for 278 DS-20. Nothing picked yet.
L348 | 01 Feb 11:56 | Harbour Lane | AL | Purchase order raised for 28 cases of TM-350. Not delivered yet.
L349 | 01 Feb 12:30 | Harbour Lane | AL | Purchase order raised for 23 cases of headlamps (HL-200). Not delivered yet.
L350 | 01 Feb 12:57 | Kiln Road | DT | Please ignore L341: entered by mistake, nothing was shipped.
L351 | 01 Feb 13:59 | Kiln Road | BM | Reserved 61 pcs of rope coils (RP-30) for order 20324, ships next week.
L352 | 01 Feb 14:12 | Kiln Road | AL | Supplier says the next delivery of FA-KIT first aid kits will be 103 pieces, date to be confirmed.
L353 | 01 Feb 14:42 | Harbour Lane | BM | Order 20594 left the building: six cases of CK-SET.
L354 | 01 Feb 15:03 | Harbour Lane | AL | Supplier dropped off six cases of SL-MAT.
L355 | 01 Feb 15:25 | Kiln Road | DT | Order 20948 left the building: four cases of CK-SET.
L356 | 01 Feb 15:51 | Kiln Road | CS | Sent out 8 cases of DS-20, order 20554.
L357 | 01 Feb 16:01 | Harbour Lane | CS | Delivery arrived, 10 pcs of gaiter pairs (GT-PR) put away.
L358 | 01 Feb 16:20 | Kiln Road | DT | Order 20243 left the building: 9 cases of tent peg bundles (TP-BND).
L359 | 02 Feb 07:18 | Kiln Road | BM | Picked and dispatched 7 cases of HL-200 for order 20371.
L360 | 02 Feb 07:57 | Kiln Road | CS | Customer asked whether we can do 121 GT-PR by Friday. Told them we would check.
L361 | 02 Feb 08:20 | Kiln Road | BM | Received 4 cases of DS-20 from supplier, PO 5554.
L362 | 02 Feb 09:23 | Harbour Lane | BM | Sent out 28 x CK-SET camp cutlery sets, order 20491.
L363 | 02 Feb 09:31 | Harbour Lane | CS | Sent out 5 x GT-PR, order 20207.
L364 | 02 Feb 10:08 | Kiln Road | BM | Order 20163 left the building: four cases of HB-1L.
L365 | 02 Feb 10:43 | Harbour Lane | CS | Correction to L362: the product was HL-200, not CK-SET. Quantity as written.
L366 | 02 Feb 11:20 | Harbour Lane | CS | Order 20564 left the building: 38 pieces of FA-KIT.
L367 | 02 Feb 12:13 | Harbour Lane | BM | Picked and dispatched 2 cases of CK-SET for order 20516.
L368 | 02 Feb 12:41 | Harbour Lane | CS | Received 2 cases of RP-30 from supplier, PO 5123.
L369 | 02 Feb 13:45 | Harbour Lane | CS | L363 has the wrong product code. Should be HL-200 instead of GT-PR, same quantity.
L370 | 02 Feb 13:53 | Kiln Road | AL | Customer return, 9 pieces of WB-500. Good condition, restocked.
L371 | 02 Feb 14:49 | Harbour Lane | AL | Customer return, 3 x HL-200. Good condition, restocked.
L372 | 02 Feb 15:46 | Kiln Road | DT | Order 20935 left the building: 66 x tent peg bundles (TP-BND).
L373 | 02 Feb 16:48 | Harbour Lane | DT | Customer return, 4 pcs of FA-KIT. Used, binned, nothing goes back into stock.
L374 | 03 Feb 07:39 | Kiln Road | BM | Wrote off 6 x trail mugs (TM-350), crushed packaging.
L375 | 03 Feb 08:30 | Harbour Lane | BM | Return from order 20648: 6 units of FA-KIT, checked and back on the shelf.
L376 | 03 Feb 09:26 | Harbour Lane | BM | Picked and dispatched 8 units of SL-MAT for order 20994.
L377 | 03 Feb 10:18 | Kiln Road | DT | Sent out 84 pcs of WB-500, order 20967.
L378 | 03 Feb 10:38 | Kiln Road | CS | Customer return, 5 units of DS-20. Good condition, restocked.
L379 | 03 Feb 10:46 | Harbour Lane | CS | Counted sleeping mats (SL-MAT): 129 pieces.
L380 | 03 Feb 11:08 | Kiln Road | BM | Supplier dropped off 36 units of rope coils (RP-30).
L381 | 03 Feb 12:11 | Kiln Road | DT | Order 20812 left the building: 10 cases of TM-350.
L382 | 03 Feb 12:55 | Kiln Road | BM | 6 units of TP-BND found damaged on the shelf, written off.
L383 | 03 Feb 13:41 | Harbour Lane | AL | Customer return, 5 pieces of SL-MAT. Good condition, restocked.
L384 | 03 Feb 14:02 | Kiln Road | DT | Received six cases of HL-200 from supplier, PO 5804.
L385 | 03 Feb 14:57 | Kiln Road | CS | 1 pcs of dry sacks (DS-20) came back unopened from order 20787, put back into stock.
L386 | 03 Feb 15:09 | Kiln Road | BM | Sent out 9 cases of CK-SET, order 20600.
L387 | 03 Feb 15:52 | Kiln Road | CS | 6 pieces of SL-MAT sleeping mats found damaged on the shelf, written off.
L388 | 03 Feb 16:54 | Harbour Lane | BM | Counted trail mugs (TM-350): 284 pieces.
L389 | 04 Feb 07:27 | Harbour Lane | CS | 1 case of rope coils (RP-30) sent across to Kiln Road to cover their orders.
L390 | 04 Feb 07:32 | Harbour Lane | CS | 1 case of gaiter pairs (GT-PR) sent across to Kiln Road to cover their orders.
L391 | 04 Feb 07:54 | Harbour Lane | CS | Supplier says the next delivery of DS-20 dry sacks will be 241 pieces, date to be confirmed.
L392 | 04 Feb 08:12 | Harbour Lane | BM | Wrote off 4 units of SL-MAT, crushed packaging.
L393 | 04 Feb 08:42 | Harbour Lane | CS | Shipped 14 cases of GT-PR to order 20349.
L394 | 04 Feb 08:50 | Kiln Road | DT | Shipped 27 x camp stoves (CM-STV) to order 20594.
L395 | 04 Feb 09:42 | Kiln Road | AL | Return from order 20676: 2 pieces of trail mugs (TM-350), checked and back on the shelf.
L396 | 04 Feb 10:29 | Harbour Lane | CS | Shipped 5 cases of sleeping mats (SL-MAT) to order 20436.
L397 | 04 Feb 11:10 | Kiln Road | AL | Scrapped 2 pieces of CK-SET camp cutlery sets after a forklift knock.
L398 | 04 Feb 11:19 | Harbour Lane | BM | Return from order 20701: 8 pieces of CM-STV camp stoves, damaged, not restocked.
L399 | 04 Feb 11:57 | Kiln Road | CS | Picked and dispatched 14 cases of camp stoves (CM-STV) for order 20173.
L400 | 04 Feb 12:54 | Harbour Lane | BM | Customer asked whether we can do 136 CK-SET by Friday. Told them we would check.
L401 | 04 Feb 13:30 | Harbour Lane | AL | Shipped 1 case of TM-350 to order 20397.
L402 | 04 Feb 14:09 | Kiln Road | CS | Picked and dispatched 19 units of gaiter pairs (GT-PR) for order 20329.
L403 | 04 Feb 14:35 | Kiln Road | AL | Supplier dropped off six cases of WB-500.
L404 | 04 Feb 15:04 | Harbour Lane | CS | Sent out four cases of dry sacks (DS-20), order 20652.
L405 | 04 Feb 15:28 | Kiln Road | BM | Shipped 8 cases of HB-1L hydration bottles to order 20290.
L406 | 04 Feb 16:25 | Kiln Road | CS | Purchase order raised for 24 cases of SL-MAT sleeping mats. Not delivered yet.
L407 | 04 Feb 16:59 | Harbour Lane | BM | Scrapped 1 units of sleeping mats (SL-MAT) after a forklift knock.
L408 | 05 Feb 07:49 | Kiln Road | AL | Picked and dispatched 44 pcs of TM-350 for order 20516.
L409 | 05 Feb 08:47 | Harbour Lane | AL | Counted RP-30: 272 pieces.
L410 | 05 Feb 08:54 | Kiln Road | DT | Supplier says the next delivery of CM-STV camp stoves will be 182 pieces, date to be confirmed.
L411 | 05 Feb 09:26 | Kiln Road | BM | Picked and dispatched one case of tent peg bundles (TP-BND) for order 20614.
L412 | 05 Feb 10:17 | Harbour Lane | CS | Goods in: 77 units of sleeping mats (SL-MAT). Checked against the delivery note.
L413 | 05 Feb 10:51 | Harbour Lane | BM | Counted hydration bottles (HB-1L): 365 pieces.
L414 | 05 Feb 11:06 | Kiln Road | DT | Supplier says the next delivery of hydration bottles (HB-1L) will be 261 pieces, date to be confirmed.
L415 | 05 Feb 11:27 | Kiln Road | CS | Order 20751 left the building: twelve cases of CM-STV.
L416 | 05 Feb 12:25 | Kiln Road | CS | Return from order 20701: 1 pcs of SL-MAT, checked and back on the shelf.
L417 | 05 Feb 12:54 | Kiln Road | CS | Order 20259 left the building: 6 cases of first aid kits (FA-KIT).
L418 | 05 Feb 13:05 | Kiln Road | CS | Wrote off 1 x trail mugs (TM-350), crushed packaging.
L419 | 05 Feb 14:03 | Harbour Lane | BM | Order 20206 left the building: 57 pcs of CK-SET.
L420 | 05 Feb 14:47 | Kiln Road | DT | Transfer to Harbour Lane: five cases of HB-1L loaded on the van.
L421 | 05 Feb 15:28 | Harbour Lane | CS | Picked and dispatched 1 case of HL-200 for order 20303.
L422 | 05 Feb 15:31 | Kiln Road | AL | 6 cases of FA-KIT sent across to Harbour Lane to cover their orders.
L423 | 05 Feb 15:52 | Kiln Road | AL | Picked and dispatched 44 pcs of RP-30 for order 20920.
L424 | 05 Feb 16:26 | Harbour Lane | DT | Picked and dispatched 1 case of CK-SET for order 20221.
L425 | 08 Feb 07:27 | Harbour Lane | BM | Note: shelf label for CK-SET replaced.
L426 | 08 Feb 08:12 | Harbour Lane | AL | Customer return, 4 pieces of CM-STV. Used, binned, nothing goes back into stock.
L427 | 08 Feb 09:04 | Harbour Lane | BM | Sent out 35 units of WB-500 water bladders, order 20509.
L428 | 08 Feb 09:12 | Harbour Lane | DT | Return from order 20109: 5 units of TP-BND, checked and back on the shelf.
L429 | 08 Feb 09:58 | Harbour Lane | DT | Picked and dispatched ten cases of rope coils (RP-30) for order 20574.
L430 | 08 Feb 11:01 | Kiln Road | DT | Return from order 20844: 6 pcs of CK-SET camp cutlery sets, damaged, not restocked.
L431 | 08 Feb 11:28 | Harbour Lane | BM | 5 pcs of hydration bottles (HB-1L) found damaged on the shelf, written off.
L432 | 08 Feb 11:32 | Harbour Lane | CS | Scrapped 5 units of RP-30 after a forklift knock.
L433 | 08 Feb 12:24 | Kiln Road | BM | 6 units of rope coils (RP-30) came back broken from order 20545, disposed of.
L434 | 08 Feb 13:03 | Harbour Lane | CS | Picked and dispatched 65 pcs of FA-KIT for order 20546.
L435 | 08 Feb 13:19 | Harbour Lane | AL | Supplier dropped off three cases of GT-PR gaiter pairs.
L436 | 08 Feb 13:33 | Harbour Lane | BM | Sent out 38 pcs of HB-1L, order 20642.
L437 | 08 Feb 14:18 | Kiln Road | DT | Stock count, SL-MAT sleeping mats. 50 pieces counted.
L438 | 08 Feb 14:47 | Harbour Lane | BM | Sent out 10 cases of camp stoves (CM-STV), order 20573.
L439 | 08 Feb 15:34 | Harbour Lane | CS | Counted FA-KIT: 41 pieces.
L440 | 08 Feb 16:16 | Kiln Road | CS | Supplier dropped off 13 cases of headlamps (HL-200).
L441 | 08 Feb 16:46 | Kiln Road | DT | Shipped 80 x FA-KIT to order 20278.
L442 | 09 Feb 07:36 | Harbour Lane | AL | Order 20262 left the building: 4 cases of HL-200.
L443 | 09 Feb 08:12 | Kiln Road | CS | Picked and dispatched 16 pcs of tent peg bundles (TP-BND) for order 20330.
L444 | 09 Feb 09:04 | Harbour Lane | CS | 5 pieces of headlamps (HL-200) found damaged on the shelf, written off.
L445 | 09 Feb 09:43 | Harbour Lane | CS | Goods in: 5 cases of TM-350 trail mugs. Checked against the delivery note.
L446 | 09 Feb 10:06 | Kiln Road | AL | 8 pcs of FA-KIT came back broken from order 20287, disposed of.
L447 | 09 Feb 10:32 | Harbour Lane | CS | Counted HB-1L: 380 pieces.
L448 | 09 Feb 11:05 | Harbour Lane | CS | Customer return, 2 units of first aid kits (FA-KIT). Used, binned, nothing goes back into stock.
L449 | 09 Feb 11:57 | Kiln Road | BM | Picked and dispatched 18 x CM-STV for order 20950.
L450 | 09 Feb 12:49 | Harbour Lane | BM | Customer return, 4 x WB-500 water bladders. Used, binned, nothing goes back into stock.
L451 | 09 Feb 13:43 | Harbour Lane | BM | Please ignore L442: entered by mistake, nothing was shipped.
L452 | 09 Feb 14:12 | Kiln Road | BM | Customer return, 7 pieces of HB-1L. Used, binned, nothing goes back into stock.
L453 | 09 Feb 14:57 | Kiln Road | AL | Shipped 29 pcs of first aid kits (FA-KIT) to order 20197.
L454 | 09 Feb 15:15 | Harbour Lane | CS | Picked and dispatched 9 pieces of HL-200 for order 20371.
L455 | 09 Feb 16:09 | Kiln Road | BM | Transfer to Harbour Lane: 67 units of GT-PR loaded on the van.
L456 | 10 Feb 07:36 | Harbour Lane | AL | Shipped 13 cases of CM-STV to order 20666.
L457 | 10 Feb 08:34 | Kiln Road | BM | Counted WB-500: 649 pieces.
L458 | 10 Feb 09:24 | Kiln Road | DT | Sent out 13 cases of FA-KIT first aid kits, order 20699.
L459 | 10 Feb 09:43 | Kiln Road | BM | Customer return, 5 units of gaiter pairs (GT-PR). Good condition, restocked.
L460 | 10 Feb 10:28 | Harbour Lane | AL | Delivery arrived, twelve cases of camp cutlery sets (CK-SET) put away.
L461 | 10 Feb 10:33 | Harbour Lane | CS | Delivery arrived, 11 cases of FA-KIT put away.
L462 | 10 Feb 11:32 | Harbour Lane | DT | Sent out 85 units of TM-350, order 20962.
L463 | 10 Feb 12:16 | Harbour Lane | BM | Goods in: eight cases of GT-PR gaiter pairs. Checked against the delivery note.
L464 | 10 Feb 12:20 | Harbour Lane | DT | Customer asked whether we can do 263 HL-200 by Friday. Told them we would check.
L465 | 10 Feb 13:20 | Harbour Lane | DT | Five cases of FA-KIT first aid kits sent across to Kiln Road to cover their orders.
L466 | 10 Feb 14:13 | Kiln Road | CS | Return from order 20470: 5 units of GT-PR, checked and back on the shelf.
L467 | 10 Feb 14:27 | Kiln Road | DT | 11 cases of HB-1L sent across to Harbour Lane to cover their orders.
L468 | 10 Feb 15:09 | Kiln Road | AL | Received 4 x tent peg bundles (TP-BND) from supplier, PO 5889.
L469 | 10 Feb 15:51 | Kiln Road | BM | Purchase order raised for 10 cases of rope coils (RP-30). Not delivered yet.
L470 | 10 Feb 16:28 | Kiln Road | AL | Order 20981 left the building: 7 x SL-MAT.
L471 | 11 Feb 07:32 | Kiln Road | CS | Sent out 72 pieces of TM-350 trail mugs, order 20133.
L472 | 11 Feb 07:56 | Harbour Lane | BM | 75 pieces of trail mugs (TM-350) sent across to Kiln Road to cover their orders.
L473 | 11 Feb 08:34 | Kiln Road | AL | Return from order 20580: 3 pcs of CM-STV, checked and back on the shelf.
L474 | 11 Feb 09:24 | Harbour Lane | AL | Order 20338 left the building: 7 cases of camp cutlery sets (CK-SET).
L475 | 11 Feb 09:29 | Harbour Lane | AL | Picked and dispatched 5 pieces of FA-KIT for order 20195.
L476 | 11 Feb 10:30 | Kiln Road | BM | Purchase order raised for 14 cases of CK-SET camp cutlery sets. Not delivered yet.
L477 | 11 Feb 10:37 | Harbour Lane | CS | Reserved 262 pcs of trail mugs (TM-350) for order 20522, ships next week.
L478 | 11 Feb 11:24 | Kiln Road | CS | Supplier dropped off 10 pcs of camp stoves (CM-STV).
L479 | 11 Feb 12:08 | Kiln Road | AL | Shipped 14 cases of TM-350 to order 20926.
L480 | 11 Feb 12:39 | Kiln Road | AL | Wrote off 2 units of SL-MAT sleeping mats, crushed packaging.
L481 | 11 Feb 13:31 | Kiln Road | BM | Customer asked whether we can do 277 CK-SET by Friday. Told them we would check.
L482 | 11 Feb 14:29 | Kiln Road | CS | Wrote off 3 x HB-1L hydration bottles, crushed packaging.
L483 | 11 Feb 15:27 | Kiln Road | DT | Shipped 62 x trail mugs (TM-350) to order 20958.
L484 | 11 Feb 16:29 | Kiln Road | BM | Transfer to Harbour Lane: 5 cases of camp stoves (CM-STV) loaded on the van.
L485 | 12 Feb 07:08 | Harbour Lane | AL | Scrapped 2 units of WB-500 water bladders after a forklift knock.
L486 | 12 Feb 07:16 | Harbour Lane | AL | Wrote off 6 pcs of WB-500, crushed packaging.
L487 | 12 Feb 07:26 | Harbour Lane | AL | Picked and dispatched eleven cases of SL-MAT sleeping mats for order 20580.
L488 | 12 Feb 07:44 | Harbour Lane | AL | Shipped 63 x CM-STV to order 20940.
L489 | 12 Feb 08:06 | Harbour Lane | DT | Cycle count HL-200: 7 pieces on the shelf.
L490 | 12 Feb 09:07 | Harbour Lane | AL | 5 pcs of FA-KIT came back unopened from order 20186, put back into stock.
L491 | 12 Feb 09:23 | Kiln Road | CS | Return from order 20410: 9 units of CK-SET, checked and back on the shelf.
L492 | 12 Feb 09:47 | Kiln Road | DT | Shipped three cases of GT-PR to order 20427.
L493 | 12 Feb 10:22 | Kiln Road | BM | Note: shelf label for TP-BND replaced.
L494 | 12 Feb 10:59 | Kiln Road | DT | Wrote off 2 pieces of CK-SET, crushed packaging.
L495 | 12 Feb 11:12 | Harbour Lane | AL | Goods in: 12 cases of DS-20. Checked against the delivery note.
L496 | 12 Feb 11:17 | Harbour Lane | DT | Shipped 17 units of HB-1L to order 20655.
L497 | 12 Feb 11:23 | Kiln Road | AL | Supplier says the next delivery of FA-KIT first aid kits will be 234 pieces, date to be confirmed.
L498 | 12 Feb 11:44 | Harbour Lane | BM | Picked and dispatched 1 case of tent peg bundles (TP-BND) for order 20258.
L499 | 12 Feb 12:25 | Kiln Road | DT | 9 pieces of WB-500 water bladders came back unopened from order 20697, put back into stock.
L500 | 12 Feb 13:29 | Harbour Lane | DT | Moved 16 pieces of water bladders (WB-500) from Harbour Lane to Kiln Road.
L501 | 12 Feb 13:41 | Kiln Road | BM | Sent out 9 x SL-MAT, order 20273.
L502 | 12 Feb 14:44 | Kiln Road | DT | Scrapped 2 units of FA-KIT first aid kits after a forklift knock.
L503 | 12 Feb 15:42 | Harbour Lane | AL | Cycle count WB-500: 42 pieces on the shelf.
L504 | 12 Feb 15:55 | Harbour Lane | CS | Wrote off 4 x TP-BND, crushed packaging.
L505 | 12 Feb 16:38 | Kiln Road | AL | Supplier dropped off 24 pieces of WB-500 water bladders.
L506 | 15 Feb 07:44 | Harbour Lane | DT | Note: shelf label for GT-PR replaced.
L507 | 15 Feb 07:47 | Kiln Road | AL | Shipped 85 units of RP-30 to order 20896.
L508 | 15 Feb 08:10 | Kiln Road | BM | 6 units of RP-30 came back unopened from order 20135, put back into stock.
L509 | 15 Feb 09:05 | Harbour Lane | CS | Customer return, 5 units of CK-SET. Good condition, restocked.
L510 | 15 Feb 09:53 | Harbour Lane | AL | Purchase order raised for 22 cases of TM-350 trail mugs. Not delivered yet.
L511 | 15 Feb 10:20 | Kiln Road | BM | Received 27 x water bladders (WB-500) from supplier, PO 5878.
L512 | 15 Feb 10:35 | Harbour Lane | DT | Return from order 20686: 7 x RP-30 rope coils, checked and back on the shelf.
L513 | 15 Feb 11:13 | Kiln Road | CS | Moved 7 cases of FA-KIT from Kiln Road to Harbour Lane.
L514 | 15 Feb 11:47 | Harbour Lane | AL | Cycle count FA-KIT: 146 pieces on the shelf.
L515 | 15 Feb 12:22 | Kiln Road | BM | Order 20890 left the building: 4 cases of WB-500.
L516 | 15 Feb 12:25 | Kiln Road | BM | Shipped 5 cases of HB-1L hydration bottles to order 20821.
L517 | 15 Feb 12:35 | Kiln Road | AL | Supplier dropped off 84 pcs of TM-350 trail mugs.
L518 | 15 Feb 13:26 | Kiln Road | DT | Transfer to Harbour Lane: 24 pcs of CM-STV loaded on the van.
L519 | 15 Feb 14:04 | Kiln Road | AL | Scrapped 3 pcs of sleeping mats (SL-MAT) after a forklift knock.
L520 | 15 Feb 14:50 | Harbour Lane | AL | 4 units of camp stoves (CM-STV) came back broken from order 20421, disposed of.
L521 | 15 Feb 15:23 | Harbour Lane | AL | Supplier dropped off 10 cases of gaiter pairs (GT-PR).
L522 | 15 Feb 15:38 | Kiln Road | DT | Sent out five cases of DS-20, order 20300.
L523 | 15 Feb 16:20 | Kiln Road | AL | 4 units of WB-500 came back unopened from order 20557, put back into stock.
L524 | 15 Feb 16:30 | Kiln Road | DT | Return from order 20170: 2 pieces of HB-1L, checked and back on the shelf.
L525 | 15 Feb 16:48 | Harbour Lane | DT | Customer return, 5 pcs of camp cutlery sets (CK-SET). Good condition, restocked.
L526 | 16 Feb 07:33 | Harbour Lane | DT | Received 6 cases of HL-200 from supplier, PO 5285.
L527 | 16 Feb 08:29 | Harbour Lane | CS | Picked and dispatched four cases of headlamps (HL-200) for order 20852.
L528 | 16 Feb 08:36 | Kiln Road | CS | Correction to L517: the quantity should be 48 pcs, not 84 units.
L529 | 16 Feb 09:27 | Harbour Lane | DT | L521 was keyed wrong. It was 11 cases, not 10 cases.
L530 | 16 Feb 10:25 | Kiln Road | BM | Order 20664 left the building: 74 pieces of RP-30.
L531 | 16 Feb 11:24 | Kiln Road | AL | Goods in: four cases of SL-MAT sleeping mats. Checked against the delivery note.
L532 | 16 Feb 11:35 | Kiln Road | DT | Quote sent to a customer for 72 DS-20. Nothing picked yet.
L533 | 16 Feb 12:34 | Kiln Road | BM | Reserved 18 pcs of HB-1L for order 20716, ships next week.
L534 | 16 Feb 13:26 | Kiln Road | CS | Order 20722 left the building: 17 pcs of GT-PR gaiter pairs.
L535 | 16 Feb 14:30 | Kiln Road | BM | Shipped 33 units of FA-KIT to order 20552.
L536 | 16 Feb 14:52 | Kiln Road | AL | Sent out eight cases of CK-SET, order 20175.
L537 | 16 Feb 15:34 | Harbour Lane | AL | Customer return, 9 pieces of dry sacks (DS-20). Good condition, restocked.
L538 | 16 Feb 16:22 | Kiln Road | BM | Received 23 cases of HL-200 from supplier, PO 5311.
L539 | 16 Feb 16:52 | Kiln Road | DT | Scrapped 5 pcs of camp cutlery sets (CK-SET) after a forklift knock.
L540 | 17 Feb 07:37 | Kiln Road | AL | Delivery arrived, 4 cases of SL-MAT put away.
L541 | 17 Feb 07:42 | Kiln Road | CS | Return from order 20194: 5 x FA-KIT, damaged, not restocked.
L542 | 17 Feb 08:29 | Kiln Road | BM | L538 was keyed wrong. It was 14 cases, not 23 cases.
L543 | 17 Feb 08:40 | Harbour Lane | CS | Quote sent to a customer for 251 RP-30. Nothing picked yet.
L544 | 17 Feb 08:58 | Harbour Lane | AL | Customer return, 1 pcs of camp stoves (CM-STV). Used, binned, nothing goes back into stock.
L545 | 17 Feb 09:07 | Kiln Road | BM | Shipped 4 pcs of headlamps (HL-200) to order 20822.
L546 | 17 Feb 09:21 | Harbour Lane | DT | Supplier dropped off 94 pcs of CM-STV camp stoves.
L547 | 17 Feb 09:52 | Kiln Road | DT | Scrapped 5 pieces of tent peg bundles (TP-BND) after a forklift knock.
L548 | 17 Feb 10:12 | Harbour Lane | BM | Counted TP-BND: 712 pieces.
L549 | 17 Feb 10:49 | Kiln Road | AL | Reserved 195 pcs of TP-BND tent peg bundles for order 20655, ships next week.
L550 | 17 Feb 11:38 | Harbour Lane | DT | Correction to L546: the quantity should be 49 pcs, not 94 pieces.
L551 | 17 Feb 12:03 | Kiln Road | DT | Delivery arrived, 30 units of camp cutlery sets (CK-SET) put away.
L552 | 17 Feb 12:31 | Harbour Lane | CS | 12 pieces of HL-200 sent across to Kiln Road to cover their orders.
L553 | 17 Feb 12:39 | Harbour Lane | BM | Order 20416 left the building: 12 pieces of HB-1L.
L554 | 17 Feb 13:34 | Harbour Lane | AL | Customer asked whether we can do 171 TP-BND by Friday. Told them we would check.
L555 | 17 Feb 13:37 | Harbour Lane | CS | Return from order 20669: 4 units of DS-20, checked and back on the shelf.
L556 | 17 Feb 13:57 | Kiln Road | AL | Sent out 17 cases of TM-350, order 20532.
L557 | 17 Feb 14:25 | Harbour Lane | AL | Received 2 cases of first aid kits (FA-KIT) from supplier, PO 5273.
L558 | 17 Feb 15:23 | Kiln Road | BM | Cycle count HB-1L: 126 pieces on the shelf.
L559 | 17 Feb 16:10 | Harbour Lane | DT | Received eleven cases of trail mugs (TM-350) from supplier, PO 5970.
L560 | 17 Feb 16:54 | Kiln Road | AL | 4 pcs of GT-PR gaiter pairs came back unopened from order 20953, put back into stock.
L561 | 18 Feb 07:47 | Kiln Road | BM | Sent out one case of SL-MAT sleeping mats, order 20989.
L562 | 18 Feb 08:47 | Kiln Road | BM | Transfer to Harbour Lane: 2 cases of FA-KIT loaded on the van.
L563 | 18 Feb 09:30 | Harbour Lane | BM | Supplier dropped off five cases of water bladders (WB-500).
L564 | 18 Feb 10:02 | Kiln Road | BM | L556 was keyed wrong. It was eight cases, not 17 cases.
L565 | 18 Feb 10:27 | Harbour Lane | AL | Delivery arrived, 9 units of CM-STV camp stoves put away.
L566 | 18 Feb 10:45 | Harbour Lane | DT | Scrapped 5 units of TP-BND after a forklift knock.
L567 | 18 Feb 11:36 | Kiln Road | AL | Delivery arrived, 8 cases of TP-BND put away.
L568 | 18 Feb 12:34 | Kiln Road | CS | Customer return, 8 units of WB-500. Good condition, restocked.
L569 | 18 Feb 13:04 | Harbour Lane | BM | Scrapped 4 units of gaiter pairs (GT-PR) after a forklift knock.
L570 | 18 Feb 14:02 | Harbour Lane | DT | Cycle count SL-MAT: 107 pieces on the shelf.
L571 | 18 Feb 14:46 | Harbour Lane | CS | Stock count, GT-PR. 814 pieces counted.
L572 | 18 Feb 15:03 | Harbour Lane | CS | Sent out 24 pieces of trail mugs (TM-350), order 20709.
L573 | 18 Feb 15:27 | Harbour Lane | CS | Customer return, 4 x FA-KIT first aid kits. Used, binned, nothing goes back into stock.
L574 | 18 Feb 15:56 | Harbour Lane | DT | Note: shelf label for HB-1L replaced.
L575 | 18 Feb 16:35 | Kiln Road | AL | Sent out one case of TM-350, order 20522.
L576 | 18 Feb 16:38 | Kiln Road | AL | Supplier says the next delivery of TM-350 trail mugs will be 287 pieces, date to be confirmed.
L577 | 19 Feb 07:41 | Harbour Lane | DT | 2 units of DS-20 dry sacks came back unopened from order 20778, put back into stock.
L578 | 19 Feb 08:01 | Harbour Lane | DT | Picked and dispatched 3 cases of SL-MAT for order 20403.
L579 | 19 Feb 08:17 | Harbour Lane | AL | 7 units of camp cutlery sets (CK-SET) came back broken from order 20732, disposed of.
L580 | 19 Feb 08:55 | Kiln Road | CS | Moved 34 pcs of sleeping mats (SL-MAT) from Kiln Road to Harbour Lane.
L581 | 19 Feb 09:32 | Kiln Road | DT | L575 was keyed wrong. It was ten cases, not 1 case.
L582 | 19 Feb 09:42 | Kiln Road | CS | Scrapped 6 pieces of camp cutlery sets (CK-SET) after a forklift knock.
L583 | 19 Feb 10:22 | Harbour Lane | AL | 4 units of HL-200 came back unopened from order 20195, put back into stock.
L584 | 19 Feb 10:36 | Kiln Road | DT | Reserved 136 pcs of SL-MAT for order 20663, ships next week.
L585 | 19 Feb 11:34 | Kiln Road | BM | Order 20286 left the building: 69 pieces of FA-KIT.
L586 | 19 Feb 12:15 | Kiln Road | BM | Quote sent to a customer for 135 TP-BND. Nothing picked yet.
L587 | 19 Feb 12:45 | Harbour Lane | BM | Wrote off 3 pcs of CK-SET camp cutlery sets, crushed packaging.
L588 | 19 Feb 13:17 | Harbour Lane | CS | Goods in: 76 pcs of CK-SET camp cutlery sets. Checked against the delivery note.
L589 | 19 Feb 13:41 | Kiln Road | AL | 2 pieces of HL-200 found damaged on the shelf, written off.
L590 | 19 Feb 14:06 | Kiln Road | AL | Delivery arrived, 38 units of CK-SET camp cutlery sets put away.
L591 | 19 Feb 14:47 | Kiln Road | AL | Supplier says the next delivery of SL-MAT sleeping mats will be 107 pieces, date to be confirmed.
L592 | 19 Feb 15:36 | Kiln Road | AL | Sent out 3 cases of TP-BND, order 20453.
L593 | 19 Feb 15:58 | Kiln Road | AL | Correction to L590: the product was DS-20, not CK-SET. Quantity as written.
L594 | 19 Feb 16:03 | Kiln Road | CS | Wrote off 3 units of GT-PR, crushed packaging.
L595 | 19 Feb 16:18 | Harbour Lane | CS | Picked and dispatched 3 cases of dry sacks (DS-20) for order 20651.
L596 | 19 Feb 16:56 | Harbour Lane | AL | 6 cases of GT-PR sent across to Kiln Road to cover their orders.
L597 | 22 Feb 07:35 | Harbour Lane | DT | Moved 7 cases of TP-BND from Harbour Lane to Kiln Road.
L598 | 22 Feb 08:29 | Harbour Lane | DT | Return from order 20301: 4 units of gaiter pairs (GT-PR), checked and back on the shelf.
L599 | 22 Feb 09:04 | Kiln Road | BM | Moved two cases of HB-1L from Kiln Road to Harbour Lane.
L600 | 22 Feb 09:35 | Kiln Road | BM | L592 is void. That order was cancelled and the goods never left.
L601 | 22 Feb 10:07 | Kiln Road | CS | Received 49 pieces of GT-PR gaiter pairs from supplier, PO 5859.
L602 | 22 Feb 11:04 | Kiln Road | AL | Stock count, HB-1L hydration bottles. 102 pieces counted.
L603 | 22 Feb 11:20 | Harbour Lane | CS | 4 cases of dry sacks (DS-20) sent across to Kiln Road to cover their orders.
L604 | 22 Feb 11:41 | Kiln Road | CS | Quote sent to a customer for 154 WB-500. Nothing picked yet.
L605 | 22 Feb 12:14 | Kiln Road | BM | Order 20203 left the building: 28 pcs of FA-KIT.
L606 | 22 Feb 13:04 | Harbour Lane | BM | 5 units of WB-500 came back broken from order 20456, disposed of.
L607 | 22 Feb 13:33 | Harbour Lane | BM | Sent out 85 pcs of HB-1L, order 20865.
L608 | 22 Feb 14:06 | Harbour Lane | BM | Moved 28 x CM-STV from Harbour Lane to Kiln Road.
L609 | 22 Feb 14:52 | Kiln Road | BM | Quote sent to a customer for 181 SL-MAT. Nothing picked yet.
L610 | 22 Feb 15:19 | Harbour Lane | AL | Shipped 2 pcs of trail mugs (TM-350) to order 20963.
L611 | 22 Feb 15:51 | Harbour Lane | BM | Return from order 20625: 5 x HL-200 headlamps, checked and back on the shelf.
L612 | 22 Feb 16:52 | Kiln Road | CS | Wrote off 1 x rope coils (RP-30), crushed packaging.
L613 | 23 Feb 07:33 | Harbour Lane | AL | Customer return, 3 pcs of camp stoves (CM-STV). Used, binned, nothing goes back into stock.
L614 | 23 Feb 07:37 | Harbour Lane | BM | Wrote off 4 pieces of trail mugs (TM-350), crushed packaging.
L615 | 23 Feb 07:58 | Harbour Lane | CS | Order 20561 left the building: 8 cases of SL-MAT sleeping mats.
L616 | 23 Feb 08:42 | Kiln Road | CS | Sent out six cases of TP-BND, order 20393.
L617 | 23 Feb 09:34 | Kiln Road | DT | Scrapped 2 units of headlamps (HL-200) after a forklift knock.
L618 | 23 Feb 10:37 | Harbour Lane | CS | Supplier dropped off 23 units of rope coils (RP-30).
L619 | 23 Feb 10:54 | Kiln Road | BM | Stock count, sleeping mats (SL-MAT). 36 pieces counted.
L620 | 23 Feb 11:04 | Kiln Road | BM | Purchase order raised for 5 cases of hydration bottles (HB-1L). Not delivered yet.
L621 | 23 Feb 11:19 | Kiln Road | DT | 3 units of RP-30 came back unopened from order 20191, put back into stock.
L622 | 23 Feb 11:27 | Harbour Lane | BM | Order 20114 left the building: 2 cases of tent peg bundles (TP-BND).
L623 | 23 Feb 12:10 | Harbour Lane | AL | L612 was booked at the wrong site. It happened at Harbour Lane.
L624 | 23 Feb 12:59 | Harbour Lane | AL | Return from order 20654: 2 pcs of TM-350, checked and back on the shelf.
L625 | 23 Feb 13:07 | Harbour Lane | CS | Scrapped 4 x TP-BND after a forklift knock.
L626 | 23 Feb 13:17 | Kiln Road | AL | Picked and dispatched 7 cases of HL-200 headlamps for order 20443.
L627 | 23 Feb 14:01 | Kiln Road | DT | Goods in: 11 cases of CK-SET. Checked against the delivery note.
L628 | 23 Feb 14:56 | Harbour Lane | DT | Order 20235 left the building: 1 case of HL-200 headlamps.
L629 | 23 Feb 15:58 | Harbour Lane | CS | 4 units of CM-STV found damaged on the shelf, written off.
L630 | 23 Feb 16:56 | Harbour Lane | DT | Wrote off 1 pcs of FA-KIT, crushed packaging.
L631 | 24 Feb 07:38 | Kiln Road | AL | Sent out 84 x CK-SET camp cutlery sets, order 20164.
L632 | 24 Feb 08:41 | Harbour Lane | CS | Goods in: 8 cases of TP-BND. Checked against the delivery note.
L633 | 24 Feb 09:45 | Harbour Lane | AL | Shipped 8 pcs of RP-30 rope coils to order 20118.
L634 | 24 Feb 10:36 | Harbour Lane | BM | Delivery arrived, 13 units of TM-350 put away.
L635 | 24 Feb 11:19 | Harbour Lane | DT | Goods in: 14 cases of GT-PR gaiter pairs. Checked against the delivery note.
L636 | 24 Feb 11:56 | Harbour Lane | AL | Picked and dispatched 3 cases of CK-SET camp cutlery sets for order 20725.
L637 | 24 Feb 12:29 | Kiln Road | DT | Goods in: 5 cases of TP-BND. Checked against the delivery note.
L638 | 24 Feb 12:41 | Kiln Road | AL | Shipped 7 pieces of CM-STV camp stoves to order 20966.
L639 | 24 Feb 12:46 | Kiln Road | BM | Goods in: 29 pcs of RP-30. Checked against the delivery note.
L640 | 24 Feb 12:57 | Kiln Road | AL | Delivery arrived, 44 pieces of CK-SET camp cutlery sets put away.
L641 | 24 Feb 13:19 | Kiln Road | BM | Delivery arrived, 13 cases of SL-MAT put away.
L642 | 24 Feb 13:49 | Kiln Road | CS | Picked and dispatched 16 pcs of HB-1L for order 20297.
L643 | 24 Feb 14:17 | Harbour Lane | CS | Customer return, 9 x CK-SET. Good condition, restocked.
L644 | 24 Feb 14:51 | Kiln Road | CS | Transfer to Harbour Lane: 2 cases of HB-1L loaded on the van.
L645 | 24 Feb 15:40 | Harbour Lane | BM | Reserved 118 pcs of CK-SET camp cutlery sets for order 20587, ships next week.
L646 | 24 Feb 15:50 | Harbour Lane | CS | Correction to L636: the product was TP-BND, not CK-SET. Quantity as written.
L647 | 24 Feb 16:33 | Harbour Lane | CS | Counted HL-200 headlamps: 11 pieces.
L648 | 24 Feb 16:56 | Kiln Road | AL | Correction to L640: the product was WB-500, not CK-SET. Quantity as written.
L649 | 25 Feb 07:09 | Harbour Lane | BM | Return from order 20978: 7 units of HL-200 headlamps, damaged, not restocked.
L650 | 25 Feb 08:02 | Kiln Road | CS | Customer return, 7 units of WB-500. Good condition, restocked.
L651 | 25 Feb 08:46 | Harbour Lane | AL | Wrote off 1 pcs of GT-PR, crushed packaging.
L652 | 25 Feb 09:43 | Kiln Road | BM | Sent out 7 cases of camp cutlery sets (CK-SET), order 20482.
L653 | 25 Feb 10:33 | Harbour Lane | CS | Return from order 20865: 7 x TP-BND, checked and back on the shelf.
L654 | 25 Feb 11:02 | Kiln Road | AL | 7 units of SL-MAT came back unopened from order 20645, put back into stock.
L655 | 25 Feb 11:34 | Kiln Road | BM | Stock count, CK-SET. 233 pieces counted.
L656 | 25 Feb 11:41 | Kiln Road | BM | Return from order 20171: 8 x WB-500, checked and back on the shelf.
L657 | 25 Feb 11:58 | Harbour Lane | BM | Scrapped 5 pcs of CK-SET camp cutlery sets after a forklift knock.
L658 | 25 Feb 12:51 | Kiln Road | AL | Shipped 2 cases of sleeping mats (SL-MAT) to order 20492.
L659 | 25 Feb 13:38 | Kiln Road | AL | Sent out one case of hydration bottles (HB-1L), order 20992.
L660 | 25 Feb 14:09 | Kiln Road | CS | Delivery arrived, 1 case of TP-BND tent peg bundles put away.
L661 | 25 Feb 14:59 | Harbour Lane | DT | Shipped 68 pcs of RP-30 rope coils to order 20515.
L662 | 25 Feb 15:59 | Harbour Lane | AL | Customer return, 1 units of TP-BND tent peg bundles. Good condition, restocked.
L663 | 25 Feb 16:35 | Harbour Lane | BM | Supplier dropped off 58 x TP-BND tent peg bundles.
L664 | 25 Feb 16:42 | Harbour Lane | CS | Purchase order raised for 26 cases of headlamps (HL-200). Not delivered yet.
L665 | 25 Feb 16:57 | Kiln Road | CS | Return from order 20593: 3 units of RP-30 rope coils, checked and back on the shelf.
L666 | 26 Feb 07:06 | Kiln Road | AL | Sent out 33 units of DS-20 dry sacks, order 20676.
L667 | 26 Feb 07:17 | Kiln Road | DT | Return from order 20741: 9 pieces of WB-500 water bladders, checked and back on the shelf.
L668 | 26 Feb 07:24 | Harbour Lane | AL | Order 20764 left the building: 4 cases of SL-MAT.
L669 | 26 Feb 08:23 | Kiln Road | DT | Customer asked whether we can do 21 FA-KIT by Friday. Told them we would check.
L670 | 26 Feb 08:54 | Harbour Lane | AL | Moved five cases of dry sacks (DS-20) from Harbour Lane to Kiln Road.
L671 | 26 Feb 09:36 | Kiln Road | DT | Sent out 8 cases of SL-MAT sleeping mats, order 20487.
L672 | 26 Feb 10:24 | Harbour Lane | BM | Cycle count TM-350: 470 pieces on the shelf.
L673 | 26 Feb 10:36 | Harbour Lane | DT | Supplier says the next delivery of HB-1L will be 55 pieces, date to be confirmed.
L674 | 26 Feb 11:02 | Kiln Road | BM | Sent out four cases of WB-500, order 20601.
L675 | 26 Feb 12:05 | Kiln Road | CS | 26 x TM-350 trail mugs sent across to Harbour Lane to cover their orders.
L676 | 26 Feb 12:23 | Harbour Lane | CS | L666 was booked at the wrong site. It happened at Harbour Lane.
L677 | 26 Feb 13:00 | Kiln Road | AL | 1 pcs of CK-SET came back unopened from order 20956, put back into stock.
L678 | 26 Feb 13:45 | Harbour Lane | CS | Picked and dispatched 4 cases of GT-PR gaiter pairs for order 20820.
L679 | 26 Feb 14:28 | Kiln Road | DT | Picked and dispatched 8 units of HB-1L for order 20846.
L680 | 26 Feb 15:06 | Harbour Lane | CS | Shipped 46 pieces of TP-BND to order 20633.
L681 | 26 Feb 15:55 | Harbour Lane | BM | Supplier says the next delivery of TM-350 will be 58 pieces, date to be confirmed.
L682 | 26 Feb 16:01 | Harbour Lane | DT | Return from order 20389: 4 pieces of dry sacks (DS-20), checked and back on the shelf.
L683 | 26 Feb 16:52 | Kiln Road | DT | Sent out 3 cases of water bladders (WB-500), order 20361.
L684 | 01 Mar 07:47 | Harbour Lane | BM | Goods in: 13 cases of camp stoves (CM-STV). Checked against the delivery note.
L685 | 01 Mar 08:02 | Kiln Road | DT | Reserved 24 pcs of trail mugs (TM-350) for order 20407, ships next week.
L686 | 01 Mar 08:54 | Kiln Road | BM | Customer asked whether we can do 283 TP-BND by Friday. Told them we would check.
L687 | 01 Mar 09:20 | Kiln Road | CS | Transfer to Harbour Lane: 83 x GT-PR gaiter pairs loaded on the van.
L688 | 01 Mar 09:51 | Harbour Lane | BM | Moved one case of gaiter pairs (GT-PR) from Harbour Lane to Kiln Road.
L689 | 01 Mar 10:45 | Harbour Lane | DT | Cycle count DS-20: 647 pieces on the shelf.
L690 | 01 Mar 11:29 | Kiln Road | CS | Shipped eight cases of CM-STV to order 20626.
L691 | 01 Mar 12:00 | Kiln Road | CS | 3 x HB-1L hydration bottles came back broken from order 20803, disposed of.
L692 | 01 Mar 12:50 | Kiln Road | DT | Stock count, HB-1L. 39 pieces counted.
L693 | 01 Mar 12:58 | Kiln Road | BM | Picked and dispatched 1 case of hydration bottles (HB-1L) for order 20752.
L694 | 01 Mar 13:36 | Harbour Lane | CS | Shipped one case of water bladders (WB-500) to order 20414.
L695 | 01 Mar 13:42 | Harbour Lane | BM | Supplier dropped off 4 cases of SL-MAT.
L696 | 01 Mar 13:47 | Harbour Lane | AL | Shipped 1 units of HL-200 to order 20331.
L697 | 01 Mar 13:59 | Kiln Road | CS | L690 is void. That order was cancelled and the goods never left.
L698 | 01 Mar 14:29 | Harbour Lane | AL | Reserved 259 pcs of RP-30 for order 20295, ships next week.
L699 | 01 Mar 14:50 | Harbour Lane | DT | Supplier dropped off 37 pcs of HB-1L hydration bottles.
L700 | 01 Mar 15:19 | Kiln Road | AL | Transfer to Harbour Lane: 16 pieces of CM-STV camp stoves loaded on the van.
L701 | 01 Mar 16:23 | Kiln Road | DT | Seven cases of tent peg bundles (TP-BND) sent across to Harbour Lane to cover their orders.
L702 | 01 Mar 16:27 | Kiln Road | DT | Quote sent to a customer for 292 HB-1L. Nothing picked yet.
L703 | 01 Mar 16:58 | Harbour Lane | DT | Scrapped 4 x CM-STV camp stoves after a forklift knock.
L704 | 02 Mar 07:45 | Kiln Road | BM | Customer return, 1 units of camp cutlery sets (CK-SET). Good condition, restocked.
L705 | 02 Mar 08:39 | Harbour Lane | BM | Delivery arrived, 4 cases of first aid kits (FA-KIT) put away.
L706 | 02 Mar 09:32 | Kiln Road | DT | Scrapped 3 units of WB-500 water bladders after a forklift knock.
L707 | 02 Mar 10:28 | Harbour Lane | BM | Counted CK-SET: 236 pieces.
L708 | 02 Mar 10:58 | Harbour Lane | BM | Return from order 20786: 1 units of RP-30, checked and back on the shelf.
L709 | 02 Mar 11:09 | Kiln Road | AL | Moved 3 pcs of FA-KIT first aid kits from Kiln Road to Harbour Lane.
L710 | 02 Mar 11:33 | Harbour Lane | BM | Order 20935 left the building: 12 pieces of TP-BND.
L711 | 02 Mar 12:09 | Harbour Lane | CS | Shipped four cases of HB-1L hydration bottles to order 20745.
L712 | 02 Mar 13:11 | Harbour Lane | BM | Supplier says the next delivery of TM-350 will be 152 pieces, date to be confirmed.
L713 | 02 Mar 14:05 | Harbour Lane | AL | Supplier dropped off 11 pieces of HL-200 headlamps.
L714 | 02 Mar 14:31 | Harbour Lane | AL | Quote sent to a customer for 141 SL-MAT. Nothing picked yet.
L715 | 02 Mar 14:34 | Kiln Road | DT | Order 20309 left the building: 5 cases of camp stoves (CM-STV).
L716 | 02 Mar 15:06 | Harbour Lane | DT | Goods in: 14 cases of hydration bottles (HB-1L). Checked against the delivery note.
L717 | 02 Mar 15:52 | Kiln Road | BM | Counted tent peg bundles (TP-BND): 790 pieces.
L718 | 02 Mar 16:22 | Harbour Lane | DT | Sent out 9 cases of trail mugs (TM-350), order 20299.
L719 | 03 Mar 07:43 | Harbour Lane | CS | Shipped three cases of WB-500 to order 20662.
L720 | 03 Mar 08:33 | Kiln Road | AL | Reserved 172 pcs of TP-BND for order 20292, ships next week.
L721 | 03 Mar 09:15 | Harbour Lane | AL | Customer return, 8 units of DS-20. Good condition, restocked.
L722 | 03 Mar 09:50 | Harbour Lane | CS | 4 units of GT-PR came back unopened from order 20815, put back into stock.
L723 | 03 Mar 10:38 | Kiln Road | BM | Counted sleeping mats (SL-MAT): 61 pieces.
L724 | 03 Mar 11:36 | Kiln Road | DT | Wrote off 6 pieces of WB-500, crushed packaging.
L725 | 03 Mar 12:28 | Kiln Road | AL | Stock count, dry sacks (DS-20). 1667 pieces counted.
L726 | 03 Mar 13:25 | Harbour Lane | DT | L715 was booked at the wrong site. It happened at Harbour Lane.
L727 | 03 Mar 14:25 | Harbour Lane | AL | Order 20568 left the building: 4 cases of HB-1L.
L728 | 03 Mar 14:49 | Kiln Road | CS | Supplier dropped off 6 cases of TM-350.
L729 | 03 Mar 15:08 | Kiln Road | CS | Picked and dispatched 8 units of RP-30 rope coils for order 20316.
L730 | 03 Mar 16:00 | Kiln Road | AL | Purchase order raised for 13 cases of TP-BND tent peg bundles. Not delivered yet.
L731 | 03 Mar 16:17 | Harbour Lane | DT | Wrote off 6 pcs of WB-500, crushed packaging.
L732 | 03 Mar 16:35 | Kiln Road | BM | 5 pieces of SL-MAT sleeping mats came back broken from order 20727, disposed of.
L733 | 03 Mar 16:47 | Harbour Lane | CS | Shipped one case of water bladders (WB-500) to order 20217.
L734 | 04 Mar 07:16 | Harbour Lane | AL | Reserved 125 pcs of HL-200 for order 20148, ships next week.
L735 | 04 Mar 08:03 | Harbour Lane | CS | Purchase order raised for 8 cases of rope coils (RP-30). Not delivered yet.
L736 | 04 Mar 08:52 | Kiln Road | CS | Transfer to Harbour Lane: 6 pcs of CK-SET camp cutlery sets loaded on the van.
L737 | 04 Mar 09:54 | Harbour Lane | AL | Customer return, 4 units of SL-MAT. Used, binned, nothing goes back into stock.
L738 | 04 Mar 10:29 | Kiln Road | AL | Delivery arrived, 7 cases of HL-200 put away.
L739 | 04 Mar 10:53 | Harbour Lane | BM | Received 2 pieces of camp cutlery sets (CK-SET) from supplier, PO 5763.
L740 | 04 Mar 11:05 | Harbour Lane | DT | Customer return, 8 x CM-STV. Used, binned, nothing goes back into stock.
L741 | 04 Mar 11:14 | Harbour Lane | CS | Counted sleeping mats (SL-MAT): 75 pieces.
L742 | 04 Mar 12:01 | Kiln Road | CS | 5 pcs of DS-20 found damaged on the shelf, written off.
L743 | 04 Mar 12:34 | Kiln Road | CS | Customer return, 7 pcs of CM-STV. Good condition, restocked.
L744 | 04 Mar 12:50 | Harbour Lane | DT | Supplier dropped off 10 cases of SL-MAT.
L745 | 04 Mar 13:24 | Harbour Lane | DT | Supplier says the next delivery of DS-20 dry sacks will be 150 pieces, date to be confirmed.
L746 | 04 Mar 13:35 | Harbour Lane | DT | Supplier says the next delivery of FA-KIT will be 226 pieces, date to be confirmed.
L747 | 04 Mar 14:16 | Harbour Lane | AL | 30 x rope coils (RP-30) sent across to Kiln Road to cover their orders.
L748 | 04 Mar 14:43 | Harbour Lane | BM | Correction: L742 belongs to Harbour Lane, not Kiln Road.
L749 | 04 Mar 15:33 | Harbour Lane | BM | Scrapped 1 pcs of WB-500 after a forklift knock.
L750 | 04 Mar 16:29 | Harbour Lane | AL | Quote sent to a customer for 23 WB-500. Nothing picked yet.
L751 | 05 Mar 07:10 | Kiln Road | DT | Sent out 25 pieces of headlamps (HL-200), order 20724.
L752 | 05 Mar 08:14 | Harbour Lane | DT | Reserved 83 pcs of CK-SET for order 20875, ships next week.
L753 | 05 Mar 09:07 | Harbour Lane | AL | Stock count, RP-30. 39 pieces counted.
L754 | 05 Mar 10:05 | Harbour Lane | BM | Sent out ten cases of CK-SET, order 20425.
L755 | 05 Mar 11:09 | Kiln Road | BM | Supplier says the next delivery of SL-MAT sleeping mats will be 129 pieces, date to be confirmed.
L756 | 05 Mar 11:56 | Kiln Road | DT | 1 x CK-SET camp cutlery sets came back unopened from order 20433, put back into stock.
L757 | 05 Mar 12:23 | Harbour Lane | AL | Reserved 246 pcs of CK-SET camp cutlery sets for order 20581, ships next week.
L758 | 05 Mar 12:52 | Kiln Road | AL | Shipped 9 cases of trail mugs (TM-350) to order 20730.
L759 | 05 Mar 13:42 | Harbour Lane | CS | Delivery arrived, 5 cases of HB-1L put away.
L760 | 05 Mar 14:39 | Kiln Road | BM | Supplier says the next delivery of TP-BND will be 299 pieces, date to be confirmed.
L761 | 05 Mar 15:12 | Harbour Lane | BM | Correction to L754: the quantity should be 1 case, not 10 cases.
L762 | 05 Mar 15:51 | Harbour Lane | CS | Delivery arrived, 14 cases of HL-200 put away.
L763 | 05 Mar 16:28 | Harbour Lane | CS | Picked and dispatched one case of RP-30 for order 20934.
L764 | 08 Mar 07:17 | Harbour Lane | BM | Order 20404 left the building: 9 cases of FA-KIT.
L765 | 08 Mar 07:51 | Harbour Lane | DT | 4 x WB-500 came back broken from order 20128, disposed of.
L766 | 08 Mar 08:05 | Harbour Lane | AL | 1 units of TP-BND found damaged on the shelf, written off.
L767 | 08 Mar 09:01 | Harbour Lane | DT | Reserved 106 pcs of CM-STV for order 20972, ships next week.
L768 | 08 Mar 09:17 | Kiln Road | BM | Received twelve cases of HL-200 from supplier, PO 5654.
L769 | 08 Mar 09:37 | Kiln Road | AL | Counted CK-SET camp cutlery sets: 230 pieces.
L770 | 08 Mar 10:40 | Kiln Road | BM | Goods in: 31 pieces of TM-350. Checked against the delivery note.
L771 | 08 Mar 10:51 | Kiln Road | DT | Shipped one case of SL-MAT to order 20365.
L772 | 08 Mar 11:50 | Kiln Road | AL | Picked and dispatched 7 cases of DS-20 for order 20644.
L773 | 08 Mar 11:59 | Harbour Lane | CS | Quote sent to a customer for 90 WB-500. Nothing picked yet.
L774 | 08 Mar 12:45 | Kiln Road | CS | Correction: L766 belongs to Kiln Road, not Harbour Lane.
L775 | 08 Mar 13:07 | Kiln Road | CS | Shipped 7 cases of water bladders (WB-500) to order 20742.
L776 | 08 Mar 13:20 | Kiln Road | CS | Scrapped 5 x dry sacks (DS-20) after a forklift knock.
L777 | 08 Mar 14:03 | Kiln Road | DT | Supplier says the next delivery of SL-MAT will be 205 pieces, date to be confirmed.
L778 | 08 Mar 14:15 | Harbour Lane | BM | 2 units of WB-500 came back broken from order 20218, disposed of.
L779 | 08 Mar 14:28 | Harbour Lane | CS | Cycle count GT-PR: 957 pieces on the shelf.
L780 | 08 Mar 14:48 | Kiln Road | BM | Supplier says the next delivery of gaiter pairs (GT-PR) will be 96 pieces, date to be confirmed.
L781 | 08 Mar 14:55 | Harbour Lane | AL | Shipped 2 cases of TM-350 trail mugs to order 20625.
L782 | 08 Mar 14:58 | Harbour Lane | AL | Picked and dispatched 58 pcs of TM-350 for order 20172.
L783 | 08 Mar 15:50 | Kiln Road | CS | Return from order 20957: 2 x SL-MAT, damaged, not restocked.
L784 | 08 Mar 16:45 | Kiln Road | CS | Sent out 17 x CK-SET camp cutlery sets, order 20219.
L785 | 09 Mar 07:43 | Kiln Road | DT | Supplier says the next delivery of RP-30 will be 173 pieces, date to be confirmed.
L786 | 09 Mar 08:00 | Harbour Lane | DT | Order 20572 left the building: 1 case of WB-500.
L787 | 09 Mar 08:08 | Kiln Road | DT | Correction to L784: the quantity should be 71 pieces, not 17 x.
L788 | 09 Mar 08:42 | Kiln Road | DT | Delivery arrived, 13 cases of RP-30 rope coils put away.
L789 | 09 Mar 08:48 | Harbour Lane | AL | Sent out 76 units of TM-350, order 20669.
L790 | 09 Mar 09:36 | Kiln Road | AL | Purchase order raised for 25 cases of DS-20. Not delivered yet.
L791 | 09 Mar 09:58 | Kiln Road | AL | Received 1 case of FA-KIT from supplier, PO 5606.
L792 | 09 Mar 10:17 | Harbour Lane | DT | Picked and dispatched 8 cases of gaiter pairs (GT-PR) for order 20927.
L793 | 09 Mar 10:32 | Harbour Lane | AL | Transfer to Kiln Road: 63 units of HB-1L loaded on the van.
L794 | 09 Mar 11:09 | Kiln Road | CS | Scrapped 1 x DS-20 after a forklift knock.
L795 | 09 Mar 11:51 | Kiln Road | BM | Shipped 22 units of camp stoves (CM-STV) to order 20397.
L796 | 09 Mar 12:39 | Kiln Road | CS | Received 5 pcs of trail mugs (TM-350) from supplier, PO 5241.
L797 | 09 Mar 12:44 | Harbour Lane | CS | Return from order 20261: 6 pieces of WB-500, checked and back on the shelf.
L798 | 09 Mar 13:33 | Harbour Lane | DT | Shipped 44 units of CK-SET camp cutlery sets to order 20863.
L799 | 09 Mar 14:00 | Kiln Road | AL | Order 20901 left the building: ten cases of GT-PR.
L800 | 09 Mar 14:29 | Harbour Lane | BM | Stock count, CK-SET. 224 pieces counted.
L801 | 09 Mar 14:52 | Harbour Lane | CS | Purchase order raised for 30 cases of RP-30. Not delivered yet.
L802 | 09 Mar 15:51 | Kiln Road | AL | Cycle count HL-200: 485 pieces on the shelf.
L803 | 09 Mar 15:58 | Harbour Lane | CS | Supplier says the next delivery of DS-20 will be 193 pieces, date to be confirmed.
L804 | 09 Mar 16:39 | Kiln Road | CS | Note: shelf label for WB-500 replaced.
L805 | 09 Mar 16:46 | Kiln Road | BM | Return from order 20667: 4 pcs of trail mugs (TM-350), checked and back on the shelf.
L806 | 10 Mar 07:31 | Kiln Road | CS | Shipped 13 cases of DS-20 to order 20286.
L807 | 10 Mar 07:48 | Kiln Road | CS | Return from order 20187: 4 pieces of TP-BND tent peg bundles, checked and back on the shelf.
L808 | 10 Mar 08:49 | Harbour Lane | DT | Correction to L798: the product was CM-STV, not CK-SET. Quantity as written.
L809 | 10 Mar 09:35 | Kiln Road | CS | Sent out 1 units of SL-MAT, order 20286.
L810 | 10 Mar 10:02 | Kiln Road | CS | Shipped 89 pcs of headlamps (HL-200) to order 20371.
L811 | 10 Mar 10:07 | Kiln Road | CS | Customer asked whether we can do 119 RP-30 by Friday. Told them we would check.
L812 | 10 Mar 10:16 | Harbour Lane | AL | Order 20319 left the building: 8 cases of GT-PR gaiter pairs.
L813 | 10 Mar 11:01 | Harbour Lane | CS | Order 20669 left the building: one case of TP-BND tent peg bundles.
L814 | 10 Mar 11:29 | Harbour Lane | AL | Received 88 units of TP-BND from supplier, PO 5449.
L815 | 10 Mar 12:14 | Kiln Road | BM | Please ignore L809: entered by mistake, nothing was shipped.
L816 | 10 Mar 12:18 | Kiln Road | AL | Wrote off 4 x camp cutlery sets (CK-SET), crushed packaging.
L817 | 10 Mar 12:32 | Kiln Road | CS | L810 is void. That order was cancelled and the goods never left.
L818 | 10 Mar 12:39 | Harbour Lane | CS | Correction to L813: the product was SL-MAT, not TP-BND. Quantity as written.
L819 | 10 Mar 13:39 | Harbour Lane | CS | Customer return, 4 pieces of HL-200. Good condition, restocked.
L820 | 10 Mar 13:54 | Harbour Lane | AL | Cycle count RP-30: 24 pieces on the shelf.
L821 | 10 Mar 14:19 | Kiln Road | BM | Sent out two cases of camp stoves (CM-STV), order 20875.
L822 | 10 Mar 14:30 | Kiln Road | AL | Shipped 15 x SL-MAT to order 20420.
L823 | 10 Mar 15:25 | Harbour Lane | CS | Reserved 155 pcs of DS-20 for order 20913, ships next week.
L824 | 10 Mar 16:16 | Kiln Road | DT | Customer return, 8 x HL-200 headlamps. Used, binned, nothing goes back into stock.
L825 | 11 Mar 07:18 | Kiln Road | AL | Cycle count FA-KIT: 45 pieces on the shelf.
L826 | 11 Mar 07:50 | Kiln Road | AL | Stock count, TP-BND tent peg bundles. 791 pieces counted.
L827 | 11 Mar 07:59 | Kiln Road | DT | Customer return, 9 pcs of DS-20 dry sacks. Used, binned, nothing goes back into stock.
L828 | 11 Mar 08:26 | Harbour Lane | BM | Customer return, 2 units of CM-STV camp stoves. Good condition, restocked.
L829 | 11 Mar 09:29 | Kiln Road | BM | Picked and dispatched 10 units of FA-KIT for order 20931.
L830 | 11 Mar 09:50 | Harbour Lane | AL | Return from order 20919: 5 x camp cutlery sets (CK-SET), checked and back on the shelf.
L831 | 11 Mar 09:59 | Kiln Road | CS | Sent out one case of CK-SET, order 20359.
L832 | 11 Mar 10:03 | Harbour Lane | CS | Wrote off 5 pcs of headlamps (HL-200), crushed packaging.
L833 | 11 Mar 10:09 | Kiln Road | BM | Delivery arrived, 12 cases of FA-KIT put away.
L834 | 11 Mar 11:10 | Harbour Lane | DT | Scrapped 3 pieces of HB-1L hydration bottles after a forklift knock.
L835 | 11 Mar 11:33 | Harbour Lane | CS | Picked and dispatched 1 case of GT-PR gaiter pairs for order 20560.
L836 | 11 Mar 12:19 | Harbour Lane | DT | Sent out four cases of CK-SET, order 20333.
L837 | 11 Mar 12:40 | Harbour Lane | DT | Stock count, HB-1L. 546 pieces counted.
L838 | 11 Mar 13:31 | Kiln Road | CS | Customer asked whether we can do 191 WB-500 by Friday. Told them we would check.
L839 | 11 Mar 14:12 | Harbour Lane | CS | 8 pieces of GT-PR came back broken from order 20199, disposed of.
L840 | 11 Mar 14:21 | Kiln Road | DT | Supplier dropped off 27 x FA-KIT first aid kits.
L841 | 11 Mar 14:50 | Harbour Lane | BM | Goods in: 9 cases of FA-KIT. Checked against the delivery note.
L842 | 11 Mar 15:40 | Kiln Road | BM | Goods in: 48 units of DS-20 dry sacks. Checked against the delivery note.
L843 | 11 Mar 16:31 | Harbour Lane | BM | Please ignore L836: entered by mistake, nothing was shipped.
L844 | 11 Mar 16:52 | Kiln Road | BM | Shipped 6 cases of TM-350 trail mugs to order 20118.
L845 | 11 Mar 16:59 | Harbour Lane | AL | Correction: L833 belongs to Harbour Lane, not Kiln Road.
L846 | 12 Mar 07:31 | Kiln Road | BM | Purchase order raised for 23 cases of TM-350. Not delivered yet.
L847 | 12 Mar 08:27 | Harbour Lane | CS | Return from order 20409: 5 x TP-BND tent peg bundles, damaged, not restocked.
L848 | 12 Mar 09:27 | Kiln Road | BM | Transfer to Harbour Lane: 62 pieces of dry sacks (DS-20) loaded on the van.
L849 | 12 Mar 09:56 | Harbour Lane | DT | Shipped 46 x TP-BND to order 20218.
L850 | 12 Mar 10:28 | Kiln Road | BM | Customer asked whether we can do 256 HB-1L by Friday. Told them we would check.
L851 | 12 Mar 10:41 | Kiln Road | AL | Customer asked whether we can do 210 RP-30 by Friday. Told them we would check.
L852 | 12 Mar 11:12 | Kiln Road | DT | Note: shelf label for HL-200 replaced.
L853 | 12 Mar 12:08 | Kiln Road | BM | Sent out 4 cases of CK-SET, order 20835.
L854 | 12 Mar 12:38 | Harbour Lane | CS | Shipped 2 pcs of RP-30 to order 20601.
L855 | 12 Mar 13:05 | Harbour Lane | BM | Supplier dropped off 1 case of SL-MAT.
L856 | 12 Mar 13:15 | Harbour Lane | DT | Note: shelf label for CK-SET replaced.
L857 | 12 Mar 13:38 | Harbour Lane | CS | Sent out 13 cases of sleeping mats (SL-MAT), order 20814.
L858 | 12 Mar 14:32 | Harbour Lane | CS | Goods in: 13 x gaiter pairs (GT-PR). Checked against the delivery note.
L859 | 12 Mar 15:15 | Harbour Lane | CS | Wrote off 2 pieces of CK-SET, crushed packaging.
L860 | 12 Mar 16:05 | Harbour Lane | CS | 4 pcs of RP-30 came back broken from order 20891, disposed of.
L861 | 12 Mar 16:15 | Kiln Road | DT | Delivery arrived, 13 cases of CM-STV camp stoves put away.
L862 | 12 Mar 16:40 | Kiln Road | BM | Stock count, HB-1L. 89 pieces counted.
L863 | 15 Mar 07:28 | Harbour Lane | DT | Supplier says the next delivery of tent peg bundles (TP-BND) will be 36 pieces, date to be confirmed.
L864 | 15 Mar 08:23 | Kiln Road | BM | Sent out 3 x RP-30 rope coils, order 20869.
L865 | 15 Mar 08:45 | Kiln Road | AL | Customer return, 9 pcs of RP-30. Good condition, restocked.
L866 | 15 Mar 09:27 | Harbour Lane | AL | 2 pieces of HL-200 found damaged on the shelf, written off.
L867 | 15 Mar 09:53 | Kiln Road | DT | Shipped 73 pcs of WB-500 to order 20462.
L868 | 15 Mar 10:15 | Kiln Road | CS | Return from order 20800: 1 pcs of camp stoves (CM-STV), checked and back on the shelf.
L869 | 15 Mar 10:54 | Harbour Lane | DT | Customer return, 7 pcs of DS-20. Good condition, restocked.
L870 | 15 Mar 11:01 | Harbour Lane | AL | Order 20689 left the building: 17 pieces of CM-STV.
L871 | 15 Mar 12:02 | Kiln Road | AL | Counted camp cutlery sets (CK-SET): 54 pieces.
L872 | 15 Mar 12:12 | Kiln Road | BM | Purchase order raised for 14 cases of FA-KIT first aid kits. Not delivered yet.
L873 | 15 Mar 12:46 | Kiln Road | BM | Shipped twelve cases of HB-1L hydration bottles to order 20521.
L874 | 15 Mar 13:37 | Kiln Road | AL | Goods in: 19 pieces of headlamps (HL-200). Checked against the delivery note.
L875 | 15 Mar 13:47 | Harbour Lane | BM | Shipped 22 x TM-350 trail mugs to order 20319.
L876 | 15 Mar 14:00 | Harbour Lane | CS | 5 units of TM-350 trail mugs came back unopened from order 20225, put back into stock.
L877 | 15 Mar 14:53 | Kiln Road | BM | L873 is void. That order was cancelled and the goods never left.
L878 | 15 Mar 15:25 | Kiln Road | DT | Customer return, 7 units of camp cutlery sets (CK-SET). Used, binned, nothing goes back into stock.
L879 | 15 Mar 15:52 | Harbour Lane | BM | Supplier says the next delivery of DS-20 will be 88 pieces, date to be confirmed.
L880 | 15 Mar 16:17 | Kiln Road | CS | Customer asked whether we can do 221 SL-MAT by Friday. Told them we would check.
L881 | 15 Mar 16:44 | Kiln Road | AL | Stock count, WB-500 water bladders. 436 pieces counted.
L882 | 16 Mar 07:06 | Harbour Lane | CS | Order 20175 left the building: 1 case of SL-MAT sleeping mats.
L883 | 16 Mar 07:23 | Kiln Road | BM | Order 20277 left the building: 1 case of CK-SET.
L884 | 16 Mar 08:26 | Harbour Lane | BM | Moved 48 pcs of HB-1L from Harbour Lane to Kiln Road.
L885 | 16 Mar 09:22 | Harbour Lane | AL | Supplier says the next delivery of camp cutlery sets (CK-SET) will be 58 pieces, date to be confirmed.
L886 | 16 Mar 09:51 | Kiln Road | DT | Return from order 20562: 6 x TP-BND, damaged, not restocked.
L887 | 16 Mar 10:33 | Harbour Lane | DT | Picked and dispatched 46 x GT-PR for order 20336.
L888 | 16 Mar 11:15 | Kiln Road | CS | Order 20817 left the building: 75 pieces of hydration bottles (HB-1L).
L889 | 16 Mar 11:57 | Kiln Road | AL | Customer asked whether we can do 278 FA-KIT by Friday. Told them we would check.
L890 | 16 Mar 12:29 | Kiln Road | AL | Cycle count GT-PR: 147 pieces on the shelf.
L891 | 16 Mar 12:35 | Kiln Road | BM | Note: shelf label for WB-500 replaced.
L892 | 16 Mar 13:39 | Kiln Road | BM | Sent out one case of CK-SET camp cutlery sets, order 20113.
L893 | 16 Mar 14:11 | Kiln Road | AL | Picked and dispatched 69 x WB-500 for order 20561.
L894 | 16 Mar 14:21 | Harbour Lane | AL | Customer return, 8 pcs of CK-SET. Good condition, restocked.
L895 | 16 Mar 14:46 | Kiln Road | CS | Shipped 17 pcs of TM-350 trail mugs to order 20650.
L896 | 16 Mar 15:29 | Kiln Road | CS | Customer asked whether we can do 200 HL-200 by Friday. Told them we would check.
L897 | 16 Mar 16:25 | Kiln Road | DT | 1 pieces of CM-STV camp stoves found damaged on the shelf, written off.
L898 | 17 Mar 07:08 | Kiln Road | CS | Delivery arrived, 90 units of gaiter pairs (GT-PR) put away.
L899 | 17 Mar 07:39 | Harbour Lane | AL | Customer return, 7 x TM-350 trail mugs. Good condition, restocked.
L900 | 17 Mar 08:12 | Harbour Lane | AL | Supplier dropped off 12 pcs of CK-SET.
L901 | 17 Mar 08:52 | Harbour Lane | AL | Reserved 244 pcs of TM-350 for order 20236, ships next week.
L902 | 17 Mar 09:30 | Kiln Road | BM | Counted sleeping mats (SL-MAT): 40 pieces.
L903 | 17 Mar 10:24 | Harbour Lane | AL | Moved 6 cases of HB-1L from Harbour Lane to Kiln Road.
L904 | 17 Mar 10:55 | Kiln Road | AL | L894 was booked at the wrong site. It happened at Kiln Road.
L905 | 17 Mar 11:42 | Kiln Road | BM | Sent out four cases of GT-PR, order 20293.
L906 | 17 Mar 11:57 | Harbour Lane | AL | Sent out 82 units of DS-20, order 20387.
L907 | 17 Mar 12:41 | Kiln Road | AL | Wrote off 5 pcs of sleeping mats (SL-MAT), crushed packaging.
L908 | 17 Mar 13:10 | Kiln Road | DT | Purchase order raised for 12 cases of TM-350. Not delivered yet.
L909 | 17 Mar 14:08 | Kiln Road | DT | Sent out 3 cases of DS-20, order 20772.
L910 | 17 Mar 15:08 | Harbour Lane | CS | Supplier dropped off 34 units of FA-KIT first aid kits.
L911 | 17 Mar 15:43 | Kiln Road | AL | Purchase order raised for 9 cases of HL-200. Not delivered yet.
L912 | 17 Mar 16:18 | Kiln Road | DT | Stock count, CM-STV. 59 pieces counted.
L913 | 18 Mar 07:50 | Kiln Road | AL | Return from order 20667: 9 pcs of CK-SET, checked and back on the shelf.
L914 | 18 Mar 08:43 | Kiln Road | DT | Supplier dropped off 9 cases of HL-200.
L915 | 18 Mar 08:46 | Kiln Road | CS | Shipped 5 x HB-1L to order 20897.
L916 | 18 Mar 09:35 | Harbour Lane | AL | Cycle count HB-1L: 427 pieces on the shelf.
