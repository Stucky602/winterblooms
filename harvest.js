// In bed order. These are short recollections, shown only after gathering a crop.
const gatherings=[
 'We picked the pods while they were still flat. Hold one up to the light and you can see the tiny peas inside.',
 'We steadied the vine with one hand and snapped off the slender beans with the other.',
 'The pods had just filled out. You could hear the first bite from the next bed.',
 'We picked the young pods below the scarlet flowers, before the strings grew tough.',
 'One thumb along the seam and a whole row of peas tumbled into the bowl.',
 'A gentle twist freed each ripe tomato. The green ones can stay on the vine.',
 'We held each pepper in one hand as we snipped the stem. Those branches bend so easily.',
 'We left a short stem above the green cap on each glossy eggplant.',
 'We pinched the tips just above a pair of leaves. Two little shoots are waiting there.',
 'A whole cluster of golden tomatoes was hiding under the lowest leaves.',
 'We loosened the soil along the row and eased the carrots out one at a time.',
 'Every time we thought we’d found the last potato, there was one more underneath.',
 'We dug down beside the long roots so the tips would come out whole.',
 'We left an inch of red stem on each beet and saved the greens for later.',
 'We gripped the leaves close to the soil. One tug and out popped a red radish with a white tail.',
 'We turned each berry over to check the underside. Only the ones that were red all over went into the basket.',
 'We cut a few stems just above a pair of leaves. The whole basket smells of mint.',
 'The smallest berries went into a shallow dish so the others wouldn’t crush them.',
 'We snipped a few sprigs of wild thyme from the edge of the bed, leaving the woody stems to grow.',
 'We picked a few tender leaves for tea. Our sleeves smelled of lemon all the way home.',
 'The cucumbers hung straight down from the trellis. We snipped them free without disturbing a single tendril.',
 'We cut the zucchini while the skins were still tender. The straight ones make the best ribbons.',
 'We left a few inches of stem on each pumpkin and carried the heavy ones in both arms.',
 'We slipped the shears under the broad leaves and cut each yellow squash at the stem.',
 'When a thumbnail could no longer dent the striped skin, we knew the squash was ready.',
 'A few soft tips from the rosemary bush were enough to scent the whole basket.',
 'We took the outer stalks of parsley first. The small leaves in the middle have room to grow.',
 'We picked a few velvety sage leaves. Just brushing against them left the scent on our fingers.',
 'A few snips above the woody base gave us enough thyme for a loaf.',
 'We cut the curling scapes first. Weeks later, the lower leaves browned and we lifted the bulbs.',
 'We trimmed the stems close so the lemons wouldn’t scratch each other in the basket.',
 'We shared the first orange right there under the tree. It was sweet enough to pick the rest.',
 'The ripe figs drooped on their stems. We cupped each one before picking it.',
 'We cut the outer stalks of chard close to the soil. New leaves were already unfurling in the middle.',
 'The first blood orange looked just like the others until we sliced it open. The flesh was deep ruby red.'
]
function harvestNote(i,j){
 const id=i*5+j
 return '<div class="cropNote">'+produce(id)+'<p>'+gatherings[id]+'</p></div>'
}
