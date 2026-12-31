/*
  The video list. One entry per video, shown in this order.

  id        Google Drive file ID (the long code in the video's share link).
            The file must be shared as "Anyone with the link – Viewer".
  title     Shown on the tile and in the player.
  category  Used for the filter chips above the gallery.
  detail    Short format line under the title, e.g. "3D animated song ad".
  client    Brand or client name (optional).
  role      What you did on it (optional).
  result    One short proof point, e.g. "3.1x ROAS" (optional).
  poster    Cover image saved in the posters folder.
  featured  true puts it in the hero at the top (first three are used).
  hidden    true keeps it off the site. Delete that part to show the video.

  The Contact and Results sections appear on the site only once they have content:
  contact   e.g. [{ label: "you@example.com", href: "mailto:you@example.com" },
                  { label: "Instagram", href: "https://instagram.com/yourname" }]
  results   e.g. [{ value: "120+", label: "ads delivered" }]
  clients   e.g. ["Brand one", "Brand two"]

  While `draft` is true the site shows a "draft preview" bar at the top.
*/
window.PORTFOLIO = {
  draft: false,
  contact: [{ label: "jblicong2327@gmail.com", href: "mailto:jblicong2327@gmail.com" }],
  results: [],
  clients: [],
  categoryOrder: ["Cinematic dramas", "Song ads", "Claymation", "UGC", "VSLs", "Reels"],
  featuredOrder: ["1rPk7R6499zI-uGTGir-Vi7BJhPT3CUsn", "192LmGtBxktyoxt8UhyILclvwCPTvQ6Uu", "122v0gHItfwBIoPMwZb5gz0toIJLD7zl6"],
  videos: [
    {"id": "192LmGtBxktyoxt8UhyILclvwCPTvQ6Uu", "title": "Ask the Wind", "category": "Song ads", "detail": "3D animated song ad", "client": "", "role": "", "result": "", "poster": "posters/08.jpg", "featured": true},
    {"id": "1rPk7R6499zI-uGTGir-Vi7BJhPT3CUsn", "title": "Tired Skin 01", "category": "Cinematic dramas", "detail": "Cinematic story ad", "client": "", "role": "", "result": "", "poster": "posters/06.jpg", "featured": true},
    {"id": "122v0gHItfwBIoPMwZb5gz0toIJLD7zl6", "title": "Hemobalance", "category": "Claymation", "detail": "Claymation ad", "client": "", "role": "", "result": "", "poster": "posters/12.jpg", "featured": true},
    {"id": "1lwuOha8ssRVx5N4n4A1i_61pa4FoefRr", "title": "Makeup Creasing", "category": "Cinematic dramas", "detail": "Cinematic story ad", "client": "", "role": "", "result": "", "poster": "posters/01.jpg"},
    {"id": "14nYs-AjKxS2D0LUxM6O2LAWP0ZXr6gwT", "title": "Shelf Builder", "category": "Song ads", "detail": "3D animated song ad", "client": "", "role": "", "result": "", "poster": "posters/10.jpg"},
    {"id": "1rzhDp3Z23XLfrii7YxrbI77pIDDAD3eH", "title": "LymphoDefend: 3D Explainer 01", "category": "VSLs", "detail": "3D explainer VSL", "client": "", "role": "", "result": "", "poster": "posters/25.jpg"},
    {"id": "1dpwtkFNF1nhS6LezSbAzswSqyNsD76nf", "title": "LymphoDefend 01", "category": "UGC", "detail": "AI UGC", "client": "", "role": "", "result": "", "poster": "posters/14.jpg"},
    {"id": "1qJ9p1AARwgnTbBybcURqbhOOCm0ZrWOm", "title": "Serene Herbs", "category": "Reels", "detail": "Instagram reel", "client": "", "role": "", "result": "", "poster": "posters/13.jpg"},
    {"id": "1kfU2AgWXWmFnbRbU4M7TO78euUXwZWJW", "title": "Maleup: Badge 78", "category": "Cinematic dramas", "detail": "Cinematic story ad · Hook 1", "client": "", "role": "", "result": "", "poster": "posters/03.jpg"},
    {"id": "1XkqgfNmHdUPUF3-xowe15mceAMQec5-h", "title": "Revella", "category": "VSLs", "detail": "VSL", "client": "", "role": "", "result": "", "poster": "posters/30.jpg"},
    {"id": "1YMkLmVzqe37xSvQSmTtbk1hptW4rFUQk", "title": "Tired Skin: The Song", "category": "Song ads", "detail": "3D animated song ad", "client": "", "role": "", "result": "", "poster": "posters/09.jpg"},
    {"id": "1Jqeu4NvZL29C4ibBJUplka7MI7c-V_Ea", "title": "Rhode Pocket", "category": "UGC", "detail": "UGC", "client": "", "role": "", "result": "", "poster": "posters/20.jpg"},
    {"id": "1F-Ywhhnw93PueWwuR5B2tT6MDWB4kbFQ", "title": "Tired Skin 02", "category": "Cinematic dramas", "detail": "Cinematic story ad", "client": "", "role": "", "result": "", "poster": "posters/05.jpg"},
    {"id": "1-sJg78Ovn3i7rRkehamPchHFvtgiYFrc", "title": "LymphoDefend VSL 01", "category": "VSLs", "detail": "VSL", "client": "", "role": "", "result": "", "poster": "posters/22.jpg"},
    {"id": "1UVwW-FZ3BrG7c_irOs9Z1H3KZ6UtDixS", "title": "Root Revive Capsules", "category": "UGC", "detail": "UGC", "client": "", "role": "", "result": "", "poster": "posters/21.jpg"},
    {"id": "1pc-7p0gO54HMugYgz09QQhRXaE8MVriH", "title": "LymphoDefend: 3D Explainer 02", "category": "VSLs", "detail": "3D explainer VSL", "client": "", "role": "", "result": "", "poster": "posters/26.jpg"},
    {"id": "1lOns5YN5WYM3L-YQxjyvssKN77j81-VH", "title": "Tired Skin 03", "category": "Cinematic dramas", "detail": "Cinematic story ad", "client": "", "role": "", "result": "", "poster": "posters/07.jpg"},
    {"id": "1uDycSiNh8bPY9PXbZv8z7bbKjAij-zqV", "title": "LymphoDefend 02", "category": "UGC", "detail": "AI UGC", "client": "", "role": "", "result": "", "poster": "posters/16.jpg"},
    {"id": "1ZNyS8hlIo_ySunGW3d6fPRtNLXrsB_c6", "title": "Relivo", "category": "VSLs", "detail": "VSL · Swedish", "client": "", "role": "", "result": "", "poster": "posters/29.jpg"},
    {"id": "1rixXK8s-Fc4AYqNDOhMzys1Xlgc3JNKd", "title": "She Don't Look", "category": "Song ads", "detail": "3D animated song ad", "client": "", "role": "", "result": "", "poster": "posters/11.jpg"},
    {"id": "1qThuSO-fyhHMOflOH6U8pSyzi7Z-5wyV", "title": "LymphoDefend 03", "category": "UGC", "detail": "AI UGC", "client": "", "role": "", "result": "", "poster": "posters/18.jpg"},
    {"id": "1If5kpxzKZ1XNrsX13kI1Hu7OcMPc-4B6", "title": "LymphoDefend VSL 02", "category": "VSLs", "detail": "VSL", "client": "", "role": "", "result": "", "poster": "posters/27.jpg"},
    {"id": "1KpvbMWKfYcjRSV_89wniKvYj-YRtoscl", "title": "The Elevator", "category": "Cinematic dramas", "detail": "Cinematic story ad", "client": "", "role": "", "result": "", "poster": "posters/04.jpg"},
    {"id": "1tvs3kQUuAiXd29EPgicdo9a4RTTcQrS6", "title": "LymphoDefend 04", "category": "UGC", "detail": "AI UGC", "client": "", "role": "", "result": "", "poster": "posters/17.jpg"},

    // Alternate hooks and variants of the videos above. Left off the site for now.
    {"id": "1MQK_ZtGSrk1dtemDU6e7JBtpRuZOUQH7", "title": "Maleup: Badge 78", "category": "Cinematic dramas", "detail": "Cinematic story ad · Hook 2", "client": "", "role": "", "result": "", "poster": "posters/02.jpg", "hidden": true},
    {"id": "1USk1vwlB1FybU-3GmYF17FRXwK_ZVBxW", "title": "LymphoDefend 05", "category": "UGC", "detail": "AI UGC", "client": "", "role": "", "result": "", "poster": "posters/15.jpg", "hidden": true},
    {"id": "1GNkHnsWSZ4HVaHp43DGwS7zUc8-dsuN9", "title": "LymphoDefend 06", "category": "UGC", "detail": "AI UGC", "client": "", "role": "", "result": "", "poster": "posters/19.jpg", "hidden": true},
    {"id": "1NZE4NBEUUfrEcfD13GvJak55Fx9RUCwi", "title": "LymphoDefend VSL 01 (alternate)", "category": "VSLs", "detail": "VSL", "client": "", "role": "", "result": "", "poster": "posters/23.jpg", "hidden": true},
    {"id": "1USnEFXS2rswM7k4DrPclM8gVhlyATBGZ", "title": "LymphoDefend: 3D Explainer 03", "category": "VSLs", "detail": "3D explainer VSL", "client": "", "role": "", "result": "", "poster": "posters/24.jpg", "hidden": true},
    {"id": "1J10ViC7R3qKOANBB-9lJhfN2PG3QwuQZ", "title": "LymphoDefend VSL 03", "category": "VSLs", "detail": "VSL", "client": "", "role": "", "result": "", "poster": "posters/28.jpg", "hidden": true}
  ]
};
