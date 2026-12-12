/**
 * English translation of the policy brief “From Adaptation to Avoiding Maladaptation”.
 * Mirrors `briefSections` in ./brief.ts section for section (same ids, same order,
 * same figures). The Arabic text is the original: when it changes, update this file too.
 */

import type { BriefBlock, BriefSection } from './brief'

const p = (text: string): BriefBlock => ({ kind: 'p', text })
const h3 = (text: string): BriefBlock => ({ kind: 'h3', text })
const callout = (text: string): BriefBlock => ({
  kind: 'callout',
  label: 'Policy implication:',
  text,
})

export const briefSectionsEn: BriefSection[] = [
  {
    id: 'executive-summary',
    title: '1. Executive summary',
    blocks: [
      p(
        "Jordan's agricultural sector faces mounting climate pressures, including rising temperatures, drought, declining rainfall, water scarcity and extreme weather events. Agricultural production is closely tied to the climate, which makes agriculture one of the economic sectors most sensitive to and most affected by climate change. Because Jordan's agricultural sector is fragile and small, the effects of climate change are immediate and pose a major challenge to most of the rural population, who depend directly or indirectly on farming for their livelihoods (Jordanian Ministry of Environment, 2022, p. 22). In response, farmers are adopting different agricultural practices or modifying their existing ones to protect their crops, maintain productivity and limit climate-related losses.",
      ),
      p(
        'The National Adaptation Plan sets out a number of adaptation priorities, including improving water-use efficiency, diversifying crops, promoting resource-conserving agriculture, and improving soil and rangeland management. However, successful adaptation depends not only on adopting measures that keep agricultural production going; it also requires assessing how these measures affect the sustainability of natural resources and the economic capacity of farmers. Hence the importance of monitoring agricultural practices, assessing their short-term effects, and identifying practices that may backfire or increase the exposure of farmers and agricultural resources to climate risks.',
      ),
      p(
        'This brief draws on a survey of 75 farmers whose responses qualified for analysis, together with direct field testimonies from farmers in Wadi Araba, Al-Mashare’ in the Jordan Valley, and Ramtha. The survey shows that 42 of the 75 farmers took action or changed an agricultural practice during the previous twelve months, and that 32 of them reported an improvement in their farming situation to varying degrees. At the same time, the responses point to challenges related to the cost of practices, the availability of water and inputs, and the need for financial support and technical extension.',
      ),
      p(
        'The field testimonies reveal additional challenges that vary from one area to another. In Wadi Araba, farmers spoke about water salinity and its cost, crop losses and difficulty accessing finance. In Al-Mashare’, they described hail and frost damage and noted that some farmers burn tyres to counter frost. In Ramtha, the testimonies covered damage from cold and heat and the spread of several pests, along with the difficulties of dealing with them.',
      ),
      p(
        'Accordingly, the brief calls for agricultural responses that take account of differing local risks and needs; for stronger agricultural extension and diagnosis; for better access to finance and appropriate technologies; and for broader knowledge of how climate events affect crops. It also stresses the importance of integrating maladaptation risk assessment into agricultural adaptation programmes, so that solving an immediate problem does not create other burdens or harms.',
      ),
    ],
  },
  {
    id: 'background',
    title: '2. Background and policy context',
    blocks: [
      p(
        'Agricultural production is closely linked to climatic conditions, and part of the rural population depends on farming as a source of income and livelihood. This makes the sector one of the most vulnerable, and leaves farmers exposed to changes in temperature, rainfall, water availability and weather events that can affect crop growth, quality and productivity.',
      ),
      p(
        'In Jordan, these challenges overlap with limited water resources and high production costs, which increases the pressure on farmers and affects their ability to respond to the risks they face. For this reason, the National Adaptation Plan targets seven programmes to strengthen the sustainability and productivity of agriculture and improve food security.',
      ),
      p(
        "Meeting these challenges requires concerted efforts to raise the sector's adaptive capacity, preparedness and resilience in the face of challenges linked to weather conditions or to current or expected climate change. It is not enough to encourage farmers to adopt new practices: it is also necessary to assess how well these practices suit local conditions, and whether they can deliver benefits without placing additional burdens on resources, the environment or farmers.",
      ),
      h3('What is maladaptation?'),
      p(
        'As defined by the Intergovernmental Panel on Climate Change (IPCC), maladaptation refers to responses or actions intended to deal with the impacts of climate change that may instead lead to adverse outcomes, increase vulnerability, shift risks onto other groups, or undermine sustainable development.',
      ),
      p(
        'This does not mean that every costly or ineffective practice is automatically maladaptation. Assessing a practice requires looking at its direct benefit, its use of resources, its costs, its social, economic and environmental effects, and how sustainable its results are.',
      ),
      p(
        'This brief therefore distinguishes between practices that farmers reported as beneficial, practices that may involve trade-offs or potential risks, and responses associated with clear harms, by their nature or according to the testimonies received about them.',
      ),
    ],
  },
  {
    id: 'methodology',
    title: '3. Methodology and scope',
    blocks: [
      p('The brief relies on the following sources of information:'),
      h3('First: the field survey'),
      p(
        'Seventy-eight people took part in the survey. Three responses were excluded from the analysis, leaving 75 qualified responses. The questions covered the climate and environmental challenges farmers face, the effects on farming activity, the adaptation practices used, the changes farmers observed after adopting those practices, and the difficulties they faced and the support they need.',
      ),
      h3('Second: field testimonies'),
      p(
        'The brief draws on direct testimonies from farmers in Wadi Araba, Amman, Al-Mashare’ in the Jordan Valley, and Ramtha, covering the problems they face, the responses they have used or propose, and the difficulties of implementing some solutions.',
      ),
      p(
        "These testimonies were treated as descriptions of farmers' experiences and local observations, not as the results of independent technical measurements or official meteorological data.",
      ),
      h3('Third: review of national policies and analytical framework'),
      p(
        "The brief draws on a review of Jordan's National Climate Change Adaptation Plan, in particular the part on the agricultural sector, as the national reference for adaptation priorities and the measures proposed to strengthen the sector's capacity to face climate risks. The review covered measures related to water and drought management, crop selection, sustainable soil and rangeland management, and resilient agricultural production systems.",
      ),
      p(
        'These directions were used as a reference for comparing the agricultural practices documented by the project with the overall goals of national adaptation, and for identifying areas that call for further assessment, support or policy intervention.',
      ),
      h3('Limitations'),
      p(
        'The survey results and testimonies reflect the experiences of the participating farmers and the areas covered by the data collection; they are not a comprehensive national estimate for all farmers in Jordan. Results on improvement, declining production or resource use are based on what participants reported, and do not on their own prove a causal link between a practice and an outcome, or that its effect will last in the long term.',
      ),
      p(
        'Some technical information in the testimonies, such as the estimate of water salinity, needs to be verified against specialised data and measurements before it is used as the basis for specific technical interventions.',
      ),
    ],
  },
  {
    id: 'key-findings',
    title: '4. Key findings',
    blocks: [
      h3('4.1 Climate and environmental challenges facing farmers'),
      p(
        'Responses from the 75 participating farmers show that the main challenges they faced included:',
      ),
      {
        kind: 'table',
        head: ['Climate challenge', 'Number of farmers'],
        rows: [
          ['Extreme heat', '47'],
          ['Low or late rainfall', '40'],
          ['Drought or irrigation water shortage', '39'],
          ['Frost or severe drops in temperature', '28'],
          ['Heatwaves during sensitive crop stages', '26'],
          ['Strong winds or dust storms', '24'],
          ['More pests or diseases that farmers believe are linked to climate conditions', '20'],
          ['Heavy rain or flash floods', '11'],
        ],
      },
      p(
        'The results point to multiple pressures on farmers that go beyond high temperatures or low rainfall: a number of participants also reported frost, strong winds, pests and heavy rain.',
      ),
      p(
        'In terms of effects on farming, 63 farmers reported lower production, 48 lower crop quality, 33 damage to or loss of part of the crop, and 31 higher production costs. In addition, 24 farmers reported a greater need for irrigation, 24 delayed planting or harvesting, and 18 more pests or diseases.',
      ),
      h3('4.2 Agricultural adaptation practices in use'),
      p(
        'Forty-two of the 75 farmers said they had taken action or changed an agricultural practice during the previous twelve months, equivalent to 56% of participants.',
      ),
      p('The main practices they mentioned were:'),
      {
        kind: 'table',
        head: ['Practice', 'Number of farmers'],
        rows: [
          ['Changing the irrigation method or schedule', '19'],
          ['Changing the crop type or variety', '13'],
          ['Adjusting fertilisation or pest and disease management', '13'],
          ['Using heat- or drought-tolerant varieties', '10'],
          ['Changing planting or harvest dates', '10'],
          ['Using organic mulch or conserving soil moisture', '9'],
          ['Shading or ventilation in protected agriculture', '8'],
          ['Using drip irrigation or improving the irrigation system', '7'],
          ['Harvesting or storing rainwater', '7'],
        ],
      },
      p(
        'These results show the range of responses farmers turn to, from adjusting the timing of farming operations and managing irrigation to changing the crops and varieties they grow.',
      ),
      h3('4.3 Outcomes reported by farmers after adopting practices'),
      p('Of the 42 farmers who said they had adopted adaptation practices:'),
      {
        kind: 'list',
        items: [
          '17 reported a significant improvement in their farming situation.',
          '15 reported a slight improvement.',
          '5 said the situation had not changed.',
          '3 said the situation had become worse.',
          '2 farmers could not tell what had changed.',
        ],
      },
      p(
        "In total, 32 of the 42 reported some degree of improvement. This reflects farmers' own assessment of the change they observed after adopting the practices; it is not an independent measure of how effective each practice is.",
      ),
      p(
        'Asked about production, 18 farmers said it had increased, 14 that it had stayed about the same and 8 that it had decreased, while one participant could not tell and another noted that there was no suitable basis for comparison.',
      ),
      p(
        'On crop quality, 21 reported an improvement, 11 that it had stayed about the same and 8 a decline, while two participants noted that there was no suitable basis for comparison.',
      ),
      p(
        'On irrigation water use, 12 farmers said use had increased after the practice, 11 that it had decreased and 15 that it had stayed about the same, while 3 said the question did not apply to them and one participant could not tell.',
      ),
      p(
        'On the operating costs of the practice or of production, 15 reported an increase, 10 a decrease and 16 that costs had stayed about the same, while one participant could not tell.',
      ),
      p(
        'These results show that adopting adaptation practices does not lead to the same outcome for every farmer: some reported better production or quality, while others reported no change or a decline, and the changes in water use and costs also varied.',
      ),
      h3('4.4 Difficulties in implementing adaptation practices'),
      p(
        'Among the 42 farmers who adopted adaptation practices, participants pointed to a number of difficulties, chiefly:',
      ),
      {
        kind: 'table',
        head: ['Difficulty', 'Number of farmers'],
        rows: [
          ['High cost', '23'],
          ['Lack of water or energy', '12'],
          ['Equipment or inputs not available', '11'],
          ['More time and effort required', '9'],
          ['Lack of knowledge or skills', '8'],
        ],
      },
      p(
        'These results highlight that knowledge of a practice, or the wish to adopt it, is not enough on its own to implement it: cost and the availability of resources and equipment are barriers for a number of farmers.',
      ),
      h3('4.5 Finance and support needed'),
      p(
        'When the 75 farmers were asked what forms of support they need, the results were as follows:',
      ),
      {
        kind: 'table',
        head: ['Type of support needed', 'Number of farmers'],
        rows: [
          ['Financial support or concessional loans', '60'],
          ['Appropriate equipment or technologies', '30'],
          ['Better access to water or water-saving technologies', '21'],
          ['Technical extension and field visits', '20'],
          ['Support from associations or cooperatives', '9'],
          ['Hands-on training', '8'],
          ['Marketing and market access', '7'],
          ['Reliable local weather information', '4'],
        ],
      },
      p(
        'Financial support and concessional loans were clearly the most requested forms of support, followed by appropriate equipment and technologies, better access to water, and technical extension.',
      ),
      p(
        'These priorities reflect the need to link adaptation programmes with practical and financial support, rather than limiting them to awareness-raising and training.',
      ),
      h3('4.6 Agricultural extension and sources of information'),
      p(
        'The responses show that farmers rely on a variety of sources when making farming decisions. The leading source was other farmers or family members, with 32 responses, followed by agricultural extension officers with 19 responses, and then the Ministry of Agriculture or its directorates with 11 responses.',
      ),
      p(
        'Of the 74 participants who answered the question on conflicting advice, 29 said they had received conflicting advice, 41 said they had not, and 4 did not remember.',
      ),
      p(
        'On access to information for dealing with heat and climate change during the previous twelve months, 41 of the 75 said they had received information, 33 said they had not, and one participant did not remember.',
      ),
      p(
        'On training, 74 participants answered the question: 43 said they had not taken part in any training, 25 that they had taken part during the previous twelve months, and 6 that they had taken part before then.',
      ),
      p(
        'These results point to the importance of strengthening agricultural extension and making clear, reliable information available to farmers, especially given the many sources of information and the reports of conflicting advice.',
      ),
    ],
  },
  {
    id: 'field-testimonies',
    title: '5. Field testimonies: how challenges and responses differ between areas',
    blocks: [
      p(
        'Alongside the quantitative results, the field visits gave a more detailed picture of the challenges farmers face in the areas visited. The cases below present the farmers’ testimonies as they reported them, without treating them as independent technical measurements.',
      ),
      h3('5.1 Wadi Araba: water salinity, production costs and difficulty accessing finance'),
      p(
        'Farmers in Wadi Araba said that the high salinity of the water they buy from the Jordan Valley Authority is one of the main challenges affecting their farming.',
      ),
      p(
        'They said that samples they had tested themselves showed a salinity level of about 2,700, without the unit of measurement being specified in the testimony. They also described seeing a layer of salt form on the trees after irrigation, and said this had affected crop growth and damaged parts of the crops.',
      ),
      p(
        'Farmers said that water costs 10 piasters per cubic metre, and that this cost is an additional burden on top of the problems facing agricultural production.',
      ),
      p(
        'To cope with their losses and increase their returns, some farmers said they had turned to growing grapes, to benefit from both the fruit and the leaves and to try to raise profits and make up for the losses they had incurred. The results, however, were the opposite: they did not make the expected profits because the fruit grew slowly and because of the challenges linked to high water salinity.',
      ),
      p(
        'They also described difficulty obtaining agricultural loans because of the registration status of their land. According to their testimonies, the land was granted to them for use under a royal grant (makrama), but registering it in the farmer’s name costs an estimated 4,000 Jordanian dinars per dunum, an amount they cannot afford. They said this limits their ability to apply for agricultural finance.',
      ),
      p(
        'Some farmers said they had lost thousands of dinars through crop failures which, according to their testimonies, were linked to these problems.',
      ),
      callout(
        'These testimonies show that farmers’ ability to respond to agricultural challenges does not depend on farming practices alone: water quality and cost, the ability to switch crops, and access to finance are all intertwined with it. They also highlight the importance of examining the link between land registration requirements and farmers’ access to agricultural loans.',
      ),
      h3('5.2 Al-Mashare’ in the Jordan Valley: frost, hail and responses to the cold'),
      p(
        'Farmers in Al-Mashare’ said they had noticed a change in how often cold spells and frost occur in recent years. They said that, by their observation, these used to recur every 8 to 10 years, but in their experience now happen almost every year.',
      ),
      p(
        'They also described the hail as having become heavier, larger and faster, and said it affects citrus trees, including the leaves, fruit and branches, whereas, according to their testimonies, the damage used to be limited to vegetables, which are less able to withstand such conditions.',
      ),
      p(
        'Farmers pointed out that citrus trees are difficult to cover for protection because they need sunlight.',
      ),
      p(
        'Among the responses farmers mentioned, some burn tyres to counter frost and raise the temperature around their crops. This practice is an example of a response intended to limit a direct agricultural loss that is at the same time associated with climate, environmental and health harms from the gases and pollutants released by burning tyres.',
      ),
      p(
        'Farmers also proposed using water sprinklers to reduce frost damage, but pointed to their high cost and said they would need direct support to be able to use them.',
      ),
      callout(
        'These testimonies show the need to pay attention to the weather events that affect crops, rather than limiting agricultural responses to drought and high temperatures. They also highlight the importance of providing suitable alternatives to practices that may cause additional harm, and of examining whether the protective measures farmers mentioned could be supported.',
      ),
      h3('5.3 Ramtha: heat, cold, pests and the need for specialised extension'),
      p(
        'Farmers in Ramtha said they had suffered damage from severe cold that destroyed some crops, as well as from high temperatures and heatwaves that they described as unprecedented.',
      ),
      p(
        'They also pointed to the spread of several pests, including whitefly, red spider mite, stem borer and mealybug.',
      ),
      p(
        'Some farmers said they had struggled to deal with these pests and had resorted to spraying pesticides and pumping more water into their greenhouses to cope with the heat, which, according to their testimonies, raised production costs.',
      ),
      p('Some also mentioned poor crop growth or crop failure without knowing what had caused it.'),
      callout(
        'These testimonies highlight the importance of providing farmers with agricultural diagnosis and specialised extension, especially when they face infestations or crop-growth problems without knowing the cause. They also show the importance of practical information that helps farmers choose suitable responses, rather than relying on measures that may raise production costs while the cause of the problem remains unclear.',
      ),
    ],
  },
  {
    id: 'matrix',
    title: '6. Matrix of adaptation practices and maladaptation risks',
    blocks: [
      p(
        'The matrix below links the practices and responses that came up in the survey or the field testimonies with the direct benefit farmers seek, the risks or trade-offs that call for attention, and the intervention needed.',
      ),
      {
        kind: 'table',
        head: [
          'Practice or response',
          'Direct benefit or aim',
          'Potential risks or trade-offs',
          'Intervention needed',
        ],
        rows: [
          [
            'Burning tyres to counter frost – Al-Mashare’',
            'Trying to raise the temperature and limit frost damage to crops',
            'Climate, environmental and health harms associated with burning tyres',
            'Provide suitable, safe alternatives for frost protection and support farmers’ access to them',
          ],
          [
            'Using water sprinklers to counter frost – Al-Mashare’',
            'Limiting frost damage, as proposed by farmers',
            'High cost that farmers find hard to bear',
            'Study the needs of the area and provide the support needed to use suitable protective measures',
          ],
          [
            'Building windbreaks – Wadi Araba',
            'Protecting crops from strong winds, as proposed by farmers',
            'High construction costs that are hard to bear',
            'Support farmers in providing the protective measures they said they need',
          ],
          [
            'Switching to grape growing – Wadi Araba',
            'Trying to increase production and returns and benefit from both fruit and leaves',
            'The testimonies did not provide enough information to assess the results of this switch or its sustainability, although farmers reported losses because they did not obtain the expected yield',
            'Follow up and evaluate the results of the farming trial before scaling it up',
          ],
          [
            'Pumping more water into greenhouses – Ramtha',
            'Trying to cope with high temperatures',
            'Higher production costs, according to farmers’ testimonies',
            'Strengthen extension on heat management and suitable practices for protected agriculture',
          ],
          [
            'Spraying pesticides against pests – Ramtha',
            'Dealing with the pests farmers reported',
            'Higher production costs, and the need to identify the pest and how to deal with it',
            'Provide agricultural diagnosis and specialised extension',
          ],
          [
            'Changing the irrigation method or schedule',
            'Responding to crop needs and water conditions',
            'Results on water use and costs may vary between farmers',
            'Assess the reported results and strengthen extension on irrigation management',
          ],
        ],
      },
      {
        kind: 'callout',
        label: 'Note:',
        text: 'Including a practice in this matrix does not automatically classify it as maladaptation. Some practices appear as responses farmers currently use, while others appear as proposals or solutions they would like to use. The table aims to highlight the questions and risks to consider when assessing a practice, not to pass final judgement on its effectiveness or sustainability.',
      },
    ],
  },
  {
    id: 'policy-gaps',
    title: '7. Policy gaps',
    blocks: [
      p(
        'Based on the survey results and the field testimonies, a number of gaps can be identified that call for the attention of the relevant authorities:',
      ),
      h3('7.1 Limited information on how climate events affect crops'),
      p(
        'The field testimonies show that farmers face challenges linked to frost, hail and strong winds, in addition to heat and water shortages. They also describe damage to specific crops and trees, but these testimonies alone are not enough to establish climate trends or measure the scale of damage at national level.',
      ),
      p(
        'This points to the need to expand information and studies on how climate change and climate events affect agricultural crops, and to link them to different areas and types of farming.',
      ),
      h3('7.2 Challenges in accessing finance and technologies'),
      p(
        'Sixty farmers said financial support or concessional loans are among their main needs, and 23 of the farmers who adopted adaptation practices cited high cost as a difficulty in implementing them.',
      ),
      p(
        'The Wadi Araba case shows, according to farmers’ testimonies, that land registration requirements can be a barrier to obtaining agricultural loans. Farmers in Al-Mashare’ also pointed to the high cost of water sprinklers for frost protection.',
      ),
      p(
        'This highlights the importance of designing fair support and financing mechanisms that take account of the actual circumstances of smallholder farmers.',
      ),
      h3('7.3 The need for suitable alternatives to harmful responses'),
      p(
        'The case of burning tyres to counter frost shows that a lack of suitable alternatives, or difficulty accessing them, may push some farmers to use responses that aim to protect crops but cause other harms.',
      ),
      p('This case calls for practical alternatives that farmers can access and afford.'),
      h3('7.4 The need to strengthen agricultural extension and diagnosis'),
      p(
        'The survey results show that a number of farmers rely on other farmers and family as their main source for farming decisions, and 29 of the 74 participants who answered the question reported receiving conflicting advice.',
      ),
      p(
        'The field testimonies from Ramtha support this need: farmers said they had been unable to identify why some crops grew poorly, and had struggled to deal with pests.',
      ),
      h3('7.5 The need to follow up adaptation practices and assess their results'),
      p(
        'The survey results show variation in the changes farmers reported after adopting practices, in terms of production, quality, water use and costs.',
      ),
      p(
        'This underlines that it is not enough to record how many farmers adopted a given practice: it is also necessary to follow up on the results they observe, the difficulties they face and the potential risks associated with the practice.',
      ),
    ],
  },
  {
    id: 'recommendations',
    title: '8. Policy recommendations',
    blocks: [
      p(
        'Based on the quantitative results and the field testimonies, the brief recommends the following:',
      ),
      h3('1. Integrate maladaptation risk assessment into agricultural adaptation programmes'),
      p(
        'Programmes that support agricultural adaptation should assess practices in terms of their direct benefit, their costs, their use of resources and their potential effects on the environment and on farmers. They should also follow up on the results farmers report after adopting practices, and should not treat the mere application of a practice as evidence that adaptation has succeeded.',
      ),
      h3('2. Strengthen monitoring of irrigation water quality and address salinity challenges'),
      p(
        'The testimonies of Wadi Araba farmers highlight the importance of the quality and cost of irrigation water, and of the effects they observed on trees and crops. The brief recommends stronger monitoring of water quality and making the related information available to farmers, to help them understand the problem and make appropriate decisions about irrigation and production.',
      ),
      h3('3. Support agricultural protection measures suited to local conditions'),
      p(
        'The needs of areas where farmers reported crops exposed to strong winds, frost and hail should be studied, and the provision of protective measures suited to their conditions should be supported. This includes responding to the proposals farmers put forward, such as windbreaks and water sprinklers against frost, while taking into account their cost and farmers’ ability to afford them.',
      ),
      h3('4. Provide suitable alternatives to practices that may cause additional harm'),
      p(
        'The testimonies from Al-Mashare’ show the need to provide alternatives to burning tyres to counter frost. Interventions should focus on solutions that farmers can use in practice, and should take account of their cost and accessibility, so that farmers are not forced to resort to responses associated with environmental and health harms.',
      ),
      h3(
        '5. Strengthen agricultural extension and specialised diagnosis of pests and crop problems',
      ),
      p(
        'The findings call for more field visits and agricultural extension, and for technical support for farmers when pests appear, crops grow poorly or production declines. Attention should also be given to providing clear information that helps farmers identify problems before choosing practices or using pesticides.',
      ),
      h3('6. Develop financing mechanisms that reflect the circumstances of smallholder farmers'),
      p(
        'Given that financial support and concessional loans were the most requested forms of support in the survey, and given the barriers Wadi Araba farmers described regarding land registration, the brief recommends studying financing mechanisms better suited to the circumstances of smallholder farmers, including financing options and guarantees that do not make registered land ownership the only route to finance, in line with the regulations in force.',
      ),
      p(
        'Support should also be directed towards the equipment and technologies farmers said they need, including measures to protect against the weather events that affect crops.',
      ),
      h3(
        '7. Expand research and information on the effects of climate change on agricultural crops',
      ),
      p(
        'The field testimonies point to challenges linked to cold, frost, hail and strong winds, as well as heat and drought. The brief recommends expanding studies and information on the effects of these events on agricultural crops in different areas, and better linking climate information to local agricultural needs.',
      ),
      h3('8. Develop local monitoring of adaptation practices and maladaptation risks'),
      p(
        'The brief recommends developing a monitoring mechanism that gathers information on the practices farmers adopt, the results they observe, the associated costs and difficulties, and any potential negative effects. This information can help improve the design of agricultural adaptation programmes and target support and extension according to local needs.',
      ),
    ],
  },
  {
    id: 'national-adaptation-plan',
    title: "9. Links to Jordan's National Adaptation Plan",
    blocks: [
      p(
        "The National Adaptation Plan (NAP) is an important policy framework guiding Jordan's efforts to deal with the impacts of climate change, including the risks facing the agricultural sector.",
      ),
      p(
        'A review of the relevant parts of the plan, in particular pages 25–27 and 36–40, highlights the focus on drought, rising temperatures and the impact of climate change on agricultural production, as well as the stated need for more information on how climate change affects agricultural crops.',
      ),
      p(
        'The field testimonies gathered by the project add a local dimension to these priorities: farmers in Al-Mashare’ and Ramtha reported damage linked to cold, frost and hail, while farmers in Wadi Araba pointed to water salinity and strong winds.',
      ),
      p(
        'These findings are not meant to treat field testimonies as a substitute for climate data or agricultural studies, but to highlight topics that call for further research and documentation, helping to complete our knowledge of the risks facing crops in different areas.',
      ),
      p(
        "In this light, the brief's recommendations complement the National Adaptation Plan's direction towards strengthening information on the agricultural sector, by calling for:",
      ),
      {
        kind: 'list',
        items: [
          'Expanding information and studies on how climate change affects agricultural crops.',
          'Paying attention to the weather events whose effects farmers reported, including frost, hail and strong winds.',
          'Better linking climate information to agricultural needs at area level.',
          'Supporting agricultural extension and practices that respond to local conditions.',
          'Following up on the effects of adaptation practices, including potential risks and trade-offs.',
        ],
      },
      p(
        'In this way, the brief seeks to make a field-based contribution that complements national efforts, by conveying farmers’ experiences and identifying topics that deserve more attention in climate-related agricultural planning.',
      ),
    ],
  },
  {
    id: 'conclusion',
    title: '10. Conclusion',
    blocks: [
      p(
        'The survey results and field testimonies show that farmers in the areas covered by the project are dealing with multiple challenges that affect production, crop quality and the costs of farming. They also show that farmers are adopting a variety of practices to deal with these challenges, but the results they reported are not uniform, varying in terms of production, quality, water use and costs.',
      ),
      p(
        'The field cases confirm that farmers’ ability to adapt depends not only on knowing the right practice, but also on the cost of implementing it, the availability of water and equipment, and access to finance and agricultural extension.',
      ),
      p(
        'Strengthening agricultural adaptation therefore requires a shift from focusing on the adoption of practices to focusing on their suitability and the sustainability of their results, following up on their potential effects, and providing practical alternatives that farmers can access.',
      ),
      p(
        'Avoiding maladaptation does not mean rejecting the practices farmers turn to. It means understanding the circumstances that lead them to adopt those practices, assessing the results, and working to improve the options available to them in ways that support their production, conserve resources and limit unintended harm.',
      ),
    ],
  },
  {
    id: 'about-project',
    title: 'About the project',
    blocks: [
      p(
        'AdaptLab Youth – Youth in Climate Action is an initiative implemented by Ard Al-Sindyan for Environmental Development (ASLA). It aims to strengthen the role of young people in understanding the challenges of adapting to climate change, documenting the agricultural practices farmers adopt, and identifying the potential risks of maladaptation.',
      ),
      p(
        'By involving young people in gathering information, engaging with farmers and analysing agricultural practices, the project seeks to turn local experiences and needs into knowledge that can inform discussions and recommendations on agricultural and climate policy in Jordan.',
      ),
    ],
  },
]
