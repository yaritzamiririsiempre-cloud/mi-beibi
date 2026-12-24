// ===== CONTENIDO DE CADA CARPETA =====
function createPhotoSlots(count, groupName, keyPrefix) {
    return Array.from({ length: count }, (_, index) => {
        const number = index + 1;
        const description = `${groupName}, foto ${number}`;
        return `
            <label class="memory-photo-slot">
                <input type="file" accept="image/*" data-photo-key="${keyPrefix}-${number}" data-photo-input aria-label="Elegir ${description}">
                <img data-photo-preview alt="${description}" hidden>
                <span class="photo-placeholder">
                    <span aria-hidden="true">📷</span>
                    <strong>${number}</strong>
                    <small data-photo-status aria-live="polite">Toca, pega o arrastra una foto</small>
                </span>
            </label>
        `;
    }).join('');
}

const folderContents = {
    'carta-amor': `
        <div class="folder-content">
            <div class="content-seal">💌</div>
            <h2 class="content-heading">Para ti, Yaritza</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            <p>Esta página está inspirada en ti. Cada color, cada palabra y cada detalle los hice pensando en todas esas cosas tuyas que admiro y que me encanta conocer.</p>
            <p>Me encanta cómo eres: alegre, creativa, creyente, cariñosa y con ese carácter tan tuyo. Quiero seguir conociéndote y compartir contigo momentos bonitos.</p>
            <p>Te amo muchísimo, mi chica preciosa, mi pony hermosa. ♡</p>
            <div class="signature">
                <p>— Con todo mi amor</p>
                <p class="signature-name">Jesús ♡</p>
            </div>
        </div>
    `,
    'recuerdos': `
        <div class="folder-content">
            <div class="content-seal">📸</div>
            <h2 class="content-heading">Nuestros recuerdos</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            <p class="content-intro">Dejo estos espacios listos para que agregues tus fotos favoritas. Elige una imagen en cada marco. ♡</p>
            <section class="memory-photo-group" aria-labelledby="togetherPhotosTitle">
                <h3 id="togetherPhotosTitle">💕 Fotos juntos <span>7 espacios</span></h3>
                <div class="memory-photo-grid">${createPhotoSlots(7, 'foto juntos', 'together')}</div>
            </section>
            <section class="memory-photo-group" aria-labelledby="yaritzaPhotosTitle">
                <h3 id="yaritzaPhotosTitle">🌸 Fotos tuyas <span>6 espacios</span></h3>
                <div class="memory-photo-grid">${createPhotoSlots(6, 'foto de Yaritza', 'yaritza-memory')}</div>
            </section>
        </div>
    `,
    'historia': `
        <div class="folder-content">
            <div class="content-seal">📖</div>
            <h2 class="content-heading">Lo que compartimos</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            <div class="story-chapter">
                <h3>🎮 Nuestros juegos</h3>
                <p>Me gusta compartir partidas contigo, jugar <strong>Roblox</strong> y recordar también los momentos en que hemos jugado <strong>Free Fire</strong>. Me encanta que podamos divertirnos juntos.</p>
            </div>
            <div class="story-chapter">
                <h3>😊 Los momentos sencillos</h3>
                <p>Me gusta conversar contigo, reírnos y compartir esos pequeños momentos que para mí tienen un significado especial.</p>
            </div>
            <div class="story-chapter">
                <h3>💕 Seguir conociéndote</h3>
                <p>Agradezco poder conocerte y quiero seguir descubriendo tus gustos, tus sueños y todas esas cosas que te hacen ser tú. Quiero escucharte, respetarte y compartir contigo con sinceridad.</p>
            </div>
        </div>
    `,
    'cantares': `
        <div class="folder-content">
            <div class="content-seal">🌹</div>
            <h2 class="content-heading">Cantares para ti</h2>
            <p class="content-intro">Me gusta compartir contigo estos versículos de Cantares, un libro que sé que aprecias.</p>
            <div class="content-divider">✦ ♡ ✦</div>

            <div class="verse-card">
                <div class="verse-num">1</div>
                <blockquote>"¡Qué hermosa eres, amada mía! ¡Qué hermosa eres! Tus ojos son como palomas."</blockquote>
                <cite>— Cantares 1:15</cite>
                <p class="verse-meaning"><strong>Lo que quiero decirte:</strong> Me encantan tus ojitos y tu sonrisa. Me pareces preciosa y quería compartir contigo estas palabras que me hacen pensar en ti.</p>
            </div>

            <div class="verse-card">
                <div class="verse-num">2</div>
                <blockquote>"Me llevó a la sala del banquete, y su bandera sobre mí es amor."</blockquote>
                <cite>— Cantares 2:4</cite>
                <p class="verse-meaning"><strong>Lo que quiero decirte:</strong> Me gusta pensar en el amor como algo que se demuestra con respeto, cariño y acciones sinceras. Eso es lo que quiero ofrecerte.</p>
            </div>

            <div class="verse-card">
                <div class="verse-num">3</div>
                <blockquote>"Toda tú eres hermosa, amada mía, y en ti no hay defecto."</blockquote>
                <cite>— Cantares 4:7</cite>
                <p class="verse-meaning"><strong>Lo que quiero decirte:</strong> No tienes que ser perfecta para que te admire. Me encanta que seas tú, con tus cualidades, tu carácter y todo lo que te hace única.</p>
            </div>

            <div class="verse-card">
                <div class="verse-num">4</div>
                <blockquote>"Has cautivado mi corazón, hermana mía, novia mía; con una sola mirada tuya, con una sola joya de tu collar."</blockquote>
                <cite>— Cantares 4:9</cite>
                <p class="verse-meaning"><strong>Lo que quiero decirte:</strong> Hay muchas cosas tuyas que admiro, y me alegra poder seguir conociéndote poco a poco.</p>
            </div>

            <div class="verse-card">
                <div class="verse-num">5</div>
                <blockquote>"Levántate, ven, amada mía, hermosa mía, y ven. Porque he aquí, ha pasado el invierno, se ha mudado, la lluvia se fue; se han mostrado las flores en la tierra."</blockquote>
                <cite>— Cantares 2:10-12</cite>
                <p class="verse-meaning"><strong>Lo que quiero decirte:</strong> Me gustan las imágenes de flores y nuevos comienzos. Ojalá siempre tengas razones para ilusionarte con todo lo bonito que viene para ti.</p>
            </div>

            <div class="verse-card">
                <div class="verse-num">6</div>
                <blockquote>"Las muchas aguas no pueden apagar el amor, ni los ríos pueden anegarlo."</blockquote>
                <cite>— Cantares 8:7</cite>
                <p class="verse-meaning"><strong>Lo que quiero decirte:</strong> Quiero que sepas que mis sentimientos son sinceros y que deseo tratarte con cariño y respeto.</p>
            </div>
        </div>
    `,
    'cualidades': `
        <div class="folder-content">
            <div class="content-seal">✨</div>
            <h2 class="content-heading">Lo que amo de ti</h2>
            <div class="content-divider">✦ ♡ ✦</div>

            <div class="quality-group">
                <h3>💖 Por cómo eres</h3>
                <div class="quality-item"><span>🌸</span><p>Me pareces <strong>hermosa</strong>; me encantan tu sonrisa, tus ojitos y tu cabello.</p></div>
                <div class="quality-item"><span>✨</span><p>Admiro que tengas <strong>tus propias ideas</strong> y que defiendas lo que consideras importante.</p></div>
                <div class="quality-item"><span>👶</span><p>Me encanta el <strong>cariño que tienes por los niños</strong> y lo feliz que te hace verlos sonreír.</p></div>
                <div class="quality-item"><span>😄</span><p>Me gusta tu lado <strong>risueño y bromista</strong>, incluso tus bromas medio raras.</p></div>
            </div>

            <div class="quality-group">
                <h3>🧠 Por tu inteligencia</h3>
                <div class="quality-item"><span>🗣️</span><p>Admiro cómo sabes <strong>expresarte y hablar delante del público</strong>.</p></div>
                <div class="quality-item"><span>⚖️</span><p>Me gusta que <strong>defiendas tus ideas</strong> y no te quedes callada cuando algo te parece incorrecto.</p></div>
                <div class="quality-item"><span>🎨</span><p>Me encanta tu <strong>creatividad</strong>, sobre todo cuando haces detalles y manualidades.</p></div>
                <div class="quality-item"><span>💪</span><p>Admiro lo <strong>dedicada y perseverante</strong> que eres cuando te propones algo.</p></div>
            </div>

            <div class="quality-group">
                <h3>🙏 Por tu fe</h3>
                <div class="quality-item"><span>✝️</span><p>Admiro tu <strong>fe y confianza en Dios</strong>, y que te guste leer la Biblia.</p></div>
                <div class="quality-item"><span>🕊️</span><p>Me gusta que valores compartir sobre <strong>Dios y su palabra</strong>.</p></div>
            </div>

            <div class="quality-group">
                <h3>💪 Por tu carácter</h3>
                <div class="quality-item"><span>🔥</span><p>Admiro que seas <strong>valiente y perseverante</strong>, incluso cuando las cosas se ponen difíciles.</p></div>
                <div class="quality-item"><span>🤝</span><p>Me gusta que <strong>defiendas a tus amigas</strong> cuando te necesitan.</p></div>
            </div>
        </div>
    `,
    'personalidad': `
        <div class="folder-content">
            <div class="content-seal">🎭</div>
            <h2 class="content-heading">Tu personalidad única</h2>
            <div class="content-divider">✦ ♡ ✦</div>

            <div class="personality-quote">
                "Me encanta que puedas pasar de estar renegando a reírte de cualquier tontería."
            </div>

            <div class="personality-trait">
                <h3>😄 Divertida y espontánea</h3>
                <p>Eres súper alegre y bien random; tu humor está rotísimo y tus bromas raras siempre me sacan una sonrisa. Eso es parte de lo que te hace tan especial.</p>
            </div>

            <div class="personality-trait">
                <h3>🔥 De carácter fuerte</h3>
                <p>A veces puedes ser impaciente, sarcástica, molestarte rápido y ser un poquito renegona. También tienes tus propias ideas y sabes defenderlas. Todo eso forma parte de tu carácter, y quiero escucharte y respetarte.</p>
            </div>

            <div class="personality-trait">
                <h3>💕 Sensible y cariñosa</h3>
                <p>Eres bien sentimental y sensible, y me encanta que puedas mostrar lo que sientes. También tienes tu carácter y sabes que mereces que te quieran bonito, con respeto y sin malos tratos.</p>
            </div>

            <div class="personality-trait">
                <h3>🗣️ Conversadora</h3>
                <p>Me encanta escucharte conversar, compartir tus ideas y reírme contigo de tus ocurrencias.</p>
            </div>

            <div class="personality-trait">
                <h3>🌸 Alegre y sonriente</h3>
                <p>Siempre me fijo en tus ojitos grandes y en tu sonrisa, que me encanta. Y cuando sacas la lengua, con esa puntita larga, me pareces demasiado tierna.</p>
            </div>

            <div class="personality-trait">
                <h3>👑 Consentida, porque te lo mereces</h3>
                <p>Sé que te gustan los detalles, que te consientan y que te demuestren interés. A veces dices que hay que rogarte un poquito; yo quiero demostrarte que me importas, siempre respetando lo que tú quieras. No tienes por qué conformarte con menos ni aceptar malos tratos.</p>
            </div>

            <div class="personality-trait">
                <h3>😄 Tus bromas inesperadas</h3>
                <p>A veces bromeas con que te vas a hacer lesbiana, y me da risa lo random que puedes ser. Lo importante para mí es que puedas ser tú misma y que siempre te sientas respetada.</p>
            </div>

            <div class="personality-trait">
                <h3>👶 Tierna con los niños</h3>
                <p>Me parece muy bonito cuánto te gustan los niños: disfrutas jugar con ellos, cuidarlos y hacerlos reír. Su felicidad significa mucho para ti.</p>
            </div>

            <div class="personality-trait">
                <h3>🤝 Valora las amistades verdaderas</h3>
                <p>Valoro que quieras a tus amigas y que las defiendas. También sé que para ti son importantes la sinceridad, el cariño y sentirte comprendida.</p>
            </div>

            <div class="personality-quote">
                "No tienes que cambiar quién eres para sentirte querida. Me encanta que seas tú: alegre, intensa, creativa, creyente y maravillosa."
            </div>
        </div>
    `,
    'derecho': `
        <div class="folder-content">
            <div class="content-seal">⚖️</div>
            <h2 class="content-heading">Tu futuro en Derecho</h2>
            <div class="content-divider">✦ ♡ ✦</div>

            <div class="derecho-intro">
                <p class="big-quote">"Sé que quieres estudiar Derecho, y me gustaría verte alcanzar esa meta."</p>
            </div>

            <div class="derecho-reasons">
                <div class="reason-item">
                    <span class="reason-icon">🗣️</span>
                    <div>
                        <h4>Hablas muy bien</h4>
                        <p>Admiro que sepas comunicarte, expresar tus ideas y hablar delante del público.</p>
                    </div>
                </div>
                <div class="reason-item">
                    <span class="reason-icon">🎭</span>
                    <div>
                        <h4>Te desenvuelves bien</h4>
                        <p>Cuando participas en actividades puedes desenvolverte y compartir lo que piensas.</p>
                    </div>
                </div>
                <div class="reason-item">
                    <span class="reason-icon">🔍</span>
                    <div>
                        <h4>Defiendes tus ideas</h4>
                        <p>Me gusta que tengas tus propias convicciones y defiendas aquello en lo que crees.</p>
                    </div>
                </div>
                <div class="reason-item">
                    <span class="reason-icon">📖</span>
                    <div>
                        <h4>Te gusta leer</h4>
                        <p>Disfrutas leer, y sé que esa curiosidad puede acompañarte en lo que decidas aprender.</p>
                    </div>
                </div>
                <div class="reason-item">
                    <span class="reason-icon">💬</span>
                    <div>
                        <h4>Eres perseverante</h4>
                        <p>Cuando quieres conseguir algo, te esfuerzas y haces lo posible por lograrlo.</p>
                    </div>
                </div>
                <div class="reason-item">
                    <span class="reason-icon">💪</span>
                    <div>
                        <h4>Eres perseverante</h4>
                        <p>Admiro que sigas adelante incluso cuando has pasado por momentos difíciles.</p>
                    </div>
                </div>
                <div class="reason-item">
                    <span class="reason-icon">🌟</span>
                    <div>
                        <h4>Eres muy inteligente</h4>
                        <p>Tu capacidad para expresarte y defender tus ideas puede ayudarte mucho en ese camino.</p>
                    </div>
                </div>
            </div>

            <div class="derecho-message">
                <p>Espero que puedas cumplir esa meta. Quiero apoyarte, respetar tus decisiones y celebrar tus avances contigo. ⚖️💕</p>
            </div>
        </div>
    `,
    'gustos': `
        <div class="folder-content">
            <div class="content-seal">🦄</div>
            <h2 class="content-heading">Tus gustos favoritos</h2>
            <div class="content-divider">✦ ♡ ✦</div>

            <div class="gustos-section">
                <h3>🎨 Tus colores</h3>
                <div class="color-circles">
                    <div class="color-circle pink"><span>Rosado</span></div>
                    <div class="color-circle white-c"><span>Blanco</span></div>
                    <div class="color-circle burgundy"><span>Borgoña</span></div>
                    <div class="color-circle blue-c"><span>Azul</span></div>
                    <div class="color-circle purple-c"><span>Morado</span></div>
                </div>
            </div>

            <div class="gustos-section">
                <h3>✨ Cosas que amas</h3>
                <div class="gustos-grid">
                    <div class="gusto-item"><span>⭐</span><p>Estrellas</p></div>
                    <div class="gusto-item"><span>🌅</span><p>Atardeceres</p></div>
                    <div class="gusto-item"><span>🌹</span><p>Rosas</p></div>
                    <div class="gusto-item"><span>🦄</span><p>Unicornios</p></div>
                    <div class="gusto-item"><span>🐴</span><p>Ponis</p></div>
                    <div class="gusto-item"><span>🐶</span><p>Perritos</p></div>
                    <div class="gusto-item"><span>🐱</span><p>Pusheen</p></div>
                </div>
            </div>

            <div class="gustos-section">
                <h3>🍜 Tu comida favorita</h3>
                <div class="food-highlight">
                    <span class="food-emoji">🥢</span>
                    <h4>Chaufa</h4>
                    <p>Y también te encantan los camarones.</p>
                </div>
            </div>

            <div class="gustos-section">
                <h3>🎵 Música favorita</h3>
                <div class="music-list">
                    <div class="music-item">🎤 Rauw Alejandro</div>
                    <div class="music-item">🎵 Álvaro Díaz</div>
                    <div class="music-item">🐰 Bad Bunny</div>
                    <div class="music-item">💖 Mon Laferte</div>
                    <div class="music-item">🎶 Camilo</div>
                    <div class="music-item">💜 BTS</div>
                </div>
                <div class="special-song">
                    <p>⭐ Canción que te gusta: <strong>«Machu Picchu» — Camilo</strong></p>
                    <p>💜 También admiras especialmente a <strong>Jungkook</strong>.</p>
                    <p>🎤 Sé que disfrutas muchísimo la música de <strong>Rauw Alejandro</strong>.</p>
                </div>
            </div>

            <div class="gustos-section">
                <h3>🎮 Entretenimiento</h3>
                <div class="gustos-grid">
                    <div class="gusto-item"><span>📺</span><p>Animes románticos</p></div>
                    <div class="gusto-item"><span>📚</span><p>Historias de amor</p></div>
                    <div class="gusto-item"><span>💕</span><p>Lecturas de romance</p></div>
                </div>
            </div>

            <div class="gustos-section">
                <h3>🔢 Tus números</h3>
                <div class="numbers-display">
                    <div class="number-ball">4</div>
                    <div class="number-ball">8</div>
                </div>
            </div>

            <div class="gustos-section">
                <h3>💕 Pasatiempos</h3>
                <div class="hobbies-grid">
                    <div class="hobby-item">😴 Dormir</div>
                    <div class="hobby-item">🏐 Vóley</div>
                    <div class="hobby-item">📚 Leer</div>
                    <div class="hobby-item">🎧 Música</div>
                    <div class="hobby-item">🌅 Atardeceres</div>
                    <div class="hobby-item">⭐ Estrellas</div>
                    <div class="hobby-item">🤗 Abrazos</div>
                </div>
            </div>
        </div>
    `,
    'talentos': `
        <div class="folder-content">
            <div class="content-seal">🎨</div>
            <h2 class="content-heading">Talentos y creatividad</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            <div class="quality-group">
                <h3>💃 Baile y expresión</h3>
                <div class="quality-item"><span>🎶</span><p>Te gusta danzar y conoces muchas coreografías.</p></div>
                <div class="quality-item"><span>✨</span><p>Puedes ayudar a dirigir coreografías y participar en actividades.</p></div>
                <div class="quality-item"><span>🎤</span><p>Sabes expresarte y hablar delante del público.</p></div>
            </div>
            <div class="quality-group">
                <h3>🧵 Cosas hechas con cariño</h3>
                <div class="quality-item"><span>💌</span><p>Disfrutas hacer manualidades, cartitas, pulseras y detalles creativos.</p></div>
                <div class="quality-item"><span>🍰</span><p>También te gusta preparar postres.</p></div>
            </div>
        </div>
    `,
    'suenos': `
        <div class="folder-content">
            <div class="content-seal">🌟</div>
            <h2 class="content-heading">Sueños y metas</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            <div class="personality-trait">
                <h3>⚖️ Un futuro en Derecho</h3>
                <p>Sé que te gustaría estudiar Derecho. Tu forma de expresarte, defender tus ideas y perseverar pueden acompañarte hacia esa meta.</p>
            </div>
            <div class="personality-trait">
                <h3>📚 Seguir aprendiendo</h3>
                <p>Te gusta leer y participar en actividades. Ojalá cada experiencia te ayude a descubrir nuevas capacidades y caminos.</p>
            </div>
            <div class="personality-quote">Quiero que sigas creyendo en tus capacidades y celebrando cada paso que das hacia lo que sueñas. ♡</div>
        </div>
    `,
    'cocina': `
        <div class="folder-content">
            <div class="content-seal">🧁</div>
            <h2 class="content-heading">Postres y cocina</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            <div class="personality-trait">
                <h3>🍰 Preparar algo dulce</h3>
                <p>Te gusta cocinar y preparar distintos postres. Disfrutas crear cosas ricas, aunque limpiar después no sea tu parte favorita. 😄</p>
            </div>
        </div>
    `,
    'videojuegos': `
        <div class="folder-content">
            <div class="content-seal">🎮</div>
            <h2 class="content-heading">Juegos y diversión</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            <div class="gustos-section">
                <h3>🕹️ Juegos que disfrutas</h3>
                <div class="gustos-grid">
                    <div class="gusto-item"><span>🎮</span><p>Roblox</p></div>
                    <div class="gusto-item"><span>🔥</span><p>Free Fire</p></div>
                    <div class="gusto-item"><span>👻</span><p>Juegos de terror</p></div>
                </div>
            </div>
            <div class="personality-trait">
                <h3>👻 Un poquito de miedo</h3>
                <p>Te gusta probar experiencias de terror en Roblox, aunque a veces te den miedo. También disfrutas jugar y compartir partidas con tus amigas.</p>
            </div>
        </div>
    `,
    'flores': `
        <div class="folder-content">
            <div class="content-seal">🌷</div>
            <h2 class="content-heading">Flores y pequeños detalles</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            <div class="gustos-section">
                <h3>🌸 Flores que te gustan</h3>
                <div class="gustos-grid">
                    <div class="gusto-item"><span>🌷</span><p>Tulipanes</p></div>
                    <div class="gusto-item"><span>🌹</span><p>Rosas</p></div>
                    <div class="gusto-item"><span>🤍</span><p>Lirios</p></div>
                </div>
            </div>
            <div class="personality-trait">
                <h3>💌 Hecho a mano</h3>
                <p>Te encantan las cartas hechas a mano, las pulseras, manualidades y sorpresas que llevan tiempo y dedicación. Sé que un detalle pensado con cariño puede significar mucho para ti.</p>
            </div>
        </div>
    `,
    'ninos': `
        <div class="folder-content">
            <div class="content-seal">🧸</div>
            <h2 class="content-heading">Tu cariño por los niños</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            <div class="personality-trait">
                <h3>🎈 Compartir y jugar</h3>
                <p>Te gusta pasar tiempo con los niños, jugar con ellos, entretenerlos y hacerlos reír.</p>
            </div>
            <div class="personality-trait">
                <h3>😊 Una sonrisa lo vale todo</h3>
                <p>Te alegra ver a los niños felices y disfrutando. Ese cariño y esa atención son una parte muy tierna de ti.</p>
            </div>
        </div>
    `,
    'fe': `
        <div class="folder-content">
            <div class="content-seal">🙏</div>
            <h2 class="content-heading">Tu fe y lo que deseo para ti</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            <div class="personality-trait">
                <h3>✝️ Tu confianza en Dios</h3>
                <p>Admiro tu fe, que confíes en Dios y esperes que las cosas lleguen en el momento adecuado. Sé que te gusta leer la Biblia, especialmente Cantares.</p>
            </div>
            <div class="personality-trait">
                <h3>🤍 Lo que mereces</h3>
                <p>Mereces a alguien que te quiera sinceramente, te respete, te cuide y valore quién eres. También sé que para ti es importante que se preocupen por ti, te pregunten cómo estás y compartan contigo sobre Dios y su palabra.</p>
            </div>
            <div class="personality-trait">
                <h3>💌 Lo que quiero ofrecerte</h3>
                <p>Espero poder ser ese chico para ti. No quiero quedarme solo en palabras bonitas: quiero demostrarte con mis acciones que mis sentimientos son sinceros, escucharte, cuidar tus sentimientos y respetar tu fe.</p>
            </div>
            <div class="personality-quote">No quiero que dejes de ser tú para sentirte amada. Quiero quererte de una manera bonita, sincera y respetuosa, que también te haga feliz. ♡</div>
        </div>
    `,
    'te-amo': `
        <div class="folder-content">
            <div class="content-seal" style="font-size: 80px;">💕</div>
            <h2 class="content-heading">Te amo, Yaritza</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            
            <p class="big-love-text">Eres mi <strong>chica preciosa</strong>, mi bombón y mi pony hermosa.</p>
            <p class="big-love-text">Me encanta tu forma de ser: con carácter, creatividad, fe y mucho cariño.</p>

            <div class="love-counter">
                <p class="counter-label">Te amo</p>
                <p class="counter-number" id="loveCounter">0</p>
                <p class="counter-label">veces ♡</p>
            </div>

            <p>Me encanta compartir contigo, jugar Roblox, reírnos y seguir conociendo tus gustos y tus sueños. Quiero tratarte con sinceridad, escucharte y respetarte siempre.</p>

            <div class="final-hearts">
                <span>♡</span><span>♡</span><span>♡</span>
            </div>

            <div class="signature">
                <p>— Tu amor</p>
                <p class="signature-name">Jesús ♡</p>
                <p class="signature-date">Con cariño, Jesús ♡</p>
            </div>
        </div>
    `
};

// ===== ELEMENTOS DEL DOM =====
const foldersGrid = document.getElementById('foldersGrid');
const expandedContent = document.getElementById('expandedContent');
const expandedInner = document.getElementById('expandedInner');
const backBtn = document.getElementById('backBtn');
const folderCards = document.querySelectorAll('.folder-card');

// ===== ABRIR CARPETA =====
folderCards.forEach(card => {
    card.addEventListener('click', () => {
        const folderId = card.dataset.folder;
        
        // Animación: levantar la carpeta seleccionada
        card.classList.add('lift');
        
        // Desvanecer las demás
        folderCards.forEach(otherCard => {
            if (otherCard !== card) {
                otherCard.classList.add('fade-out');
            }
        });
        
        // Después de la animación, mostrar contenido expandido
        setTimeout(() => {
            foldersGrid.classList.add('hidden');
            expandedContent.classList.add('active');
            expandedInner.innerHTML = folderContents[folderId];
            document.body.style.overflow = 'hidden';
            setupPhotoSlots(expandedInner);
            
            // Si es la carpeta "te amo", animar contador
            if (folderId === 'te-amo') {
                setTimeout(animateCounter, 600);
            }
            
            // Scroll al inicio
            expandedContent.scrollTop = 0;
        }, 500);
    });
});

// ===== CERRAR CARPETA (VOLVER) =====
backBtn.addEventListener('click', () => {
    expandedContent.classList.remove('active');
    document.body.style.overflow = '';
    
    setTimeout(() => {
        foldersGrid.classList.remove('hidden');
        
        // Quitar todas las animaciones
        folderCards.forEach(card => {
            card.classList.remove('lift', 'fade-out');
        });
    }, 100);
});

// ===== CREAR ESTRELLAS DE FONDO =====
function createStars() {
    const container = document.getElementById('starsBg');
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDuration = (Math.random() * 3 + 2) + 's';
        star.style.animationDelay = (Math.random() * 3) + 's';
        const size = Math.random() * 3 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        container.appendChild(star);
    }
}

// ===== CREAR BRILLITOS =====
function createSparkles() {
    const container = document.getElementById('sparklesBg');
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle-dot');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDuration = (Math.random() * 4 + 3) + 's';
        sparkle.style.animationDelay = (Math.random() * 4) + 's';
        container.appendChild(sparkle);
    }
}

// ===== CREAR UNICORNIOS CAYENDO =====
function createUnicorns() {
    const container = document.getElementById('unicornsContainer');
    const unicorns = ['🦄', '🦄', '🦄', '🌸', '✨'];
    
    function spawnUnicorn() {
        const unicorn = document.createElement('div');
        unicorn.classList.add('falling-unicorn');
        unicorn.textContent = unicorns[Math.floor(Math.random() * unicorns.length)];
        unicorn.style.left = Math.random() * 100 + '%';
        unicorn.style.animationDuration = (Math.random() * 8 + 8) + 's';
        unicorn.style.fontSize = (Math.random() * 20 + 25) + 'px';
        container.appendChild(unicorn);
        
        setTimeout(() => {
            unicorn.remove();
        }, 16000);
    }
    
    // Crear unicornios iniciales
    for (let i = 0; i < 5; i++) {
        setTimeout(spawnUnicorn, i * 1500);
    }
    
    // Seguir creando unicornios
    setInterval(spawnUnicorn, 2500);
}

// ===== CONTADOR ANIMADO DE AMOR =====
let counterAnimated = false;

function animateCounter() {
    if (counterAnimated) return;
    counterAnimated = true;
    
    const counter = document.getElementById('loveCounter');
    if (!counter) return;
    
    const target = 3000000;
    const duration = 2500;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easeOut * target);
        
        counter.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = '3,000,000';
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// ===== EFECTO DE BRILLITOS AL HACER CLIC =====
document.addEventListener('click', (e) => {
    if (e.target.closest('.back-btn') || e.target.closest('.open-btn')) return;
    
    for (let i = 0; i < 6; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = ['✦', '✧', '♡', '✨', '🦄'][Math.floor(Math.random() * 5)];
        sparkle.style.position = 'fixed';
        sparkle.style.left = (e.clientX + (Math.random() - 0.5) * 50) + 'px';
        sparkle.style.top = (e.clientY + (Math.random() - 0.5) * 50) + 'px';
        sparkle.style.color = ['#f48fb1', '#ce93d8', '#f8bbd0', '#ffffff', '#ff9ec7'][Math.floor(Math.random() * 5)];
        sparkle.style.fontSize = (Math.random() * 15 + 12) + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.transition = 'all 1s ease';
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.style.transform = `translateY(-70px) scale(0) rotate(${Math.random() * 360}deg)`;
            sparkle.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
});

// ===== INICIALIZAR =====
createStars();
createSparkles();
createUnicorns();

// ===== ASISTENTE LOCAL DE PREGUNTAS FRECUENTES =====
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');

function normalizeQuestion(question) {
    return question
        .toLocaleLowerCase('es')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[¿?¡!,.;:]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

const questionAnswers = [
    {
        keywords: ['comida favorita', 'que comida', 'comer', 'chaufa', 'camarones'],
        answer: 'Tu comida favorita es el arroz chaufa y también te encantan los camarones. 🍜'
    },
    {
        keywords: ['color', 'colores favoritos'],
        answer: 'Te gustan el rosado claro, el blanco, el borgoña, el azul y el morado. 🎨'
    },
    {
        keywords: ['rauw alejandro', 'rauw'],
        answer: 'Sé que disfrutas muchísimo la música de Rauw Alejandro. 🎤'
    },
    {
        keywords: ['musica', 'cancion', 'cantante', 'bts', 'jungkook', 'camilo', 'rauw', 'bad bunny'],
        answer: 'Te gusta escuchar a BTS, Rauw Alejandro, NSQK, Bad Bunny, Álvaro Díaz, Mon Laferte y Camilo. También te gusta «Machu Picchu», de Camilo, y admiras especialmente a Jungkook. 🎵'
    },
    {
        keywords: ['flor', 'flores', 'tulipan', 'rosa', 'lirios'],
        answer: 'Te gustan los lirios, los tulipanes y las rosas. 🌷'
    },
    {
        keywords: ['animal', 'animales', 'mascota', 'perrito', 'perros', 'pony', 'ponis', 'unicornio', 'snoopy', 'pusheen'],
        answer: 'Te encantan los ponis y los unicornios; también te gustan Snoopy, Pusheen y los perritos. 🦄'
    },
    {
        keywords: ['numero', 'numeros favoritos'],
        answer: 'Tus números favoritos son el 4 y el 8. 🔢'
    },
    {
        keywords: ['pasatiempo', 'pasatiempos', 'hobby', 'que le gusta hacer', 'que haces en tu tiempo libre'],
        answer: 'Te gusta leer, escuchar música, danzar, jugar vóley, cocinar, hacer manualidades, dormir y jugar videojuegos. ♡'
    },
    {
        keywords: ['roblox', 'free fire', 'videojuego', 'videojuegos', 'juegos', 'jugar'],
        answer: 'Te gusta jugar Roblox, especialmente experiencias de terror aunque a veces te den miedo, y también has jugado Free Fire. 🎮'
    },
    {
        keywords: ['estudiar', 'carrera', 'profesion', 'derecho', 'abogada'],
        answer: 'Te gustaría estudiar Derecho. Admiro cómo expresas tus ideas y defiendes aquello en lo que crees. ⚖️'
    },
    {
        keywords: ['talento', 'talentos', 'habilidad', 'habilidades', 'coreografia', 'bailar', 'danzar', 'manualidad'],
        answer: 'Te gusta danzar, ayudar con coreografías, hablar en público y crear manualidades y detalles hechos a mano. ✨'
    },
    {
        keywords: ['postre', 'postres', 'cocinar', 'cocina', 'preparar'],
        answer: 'Te gusta cocinar y preparar distintos postres, aunque limpiar después no sea tu parte favorita. 🧁'
    },
    {
        keywords: ['ninos', 'niños', 'bebe', 'bebes', 'cuidar'],
        answer: 'Te gusta cuidar a los niños, jugar con ellos y hacerlos reír. Te alegra mucho verlos felices. 🧸'
    },
    {
        keywords: ['anime', 'animes', 'leer', 'lectura', 'romance', 'historias'],
        answer: 'Te gustan los animes románticos, las historias de romance y leer. 📚'
    },
    {
        keywords: ['personalidad', 'caracter', 'como es', 'describe', 'cualidades', 'random', 'humor'],
        answer: 'Eres súper alegre y random, tienes un humor rotísimo y eres bien sentimental. También tienes carácter, eres loquita y cariñosa: esa mezcla es parte de lo que te hace especial. 💕'
    },
    {
        keywords: ['abrazos', 'carino', 'cariño', 'detalles', 'regalos', 'que le gusta que hagan', 'demuestren interes'],
        answer: 'Te gustan los abrazos, los detalles hechos a mano, las flores y que te demuestren interés y cariño. Mereces que siempre te traten con respeto. 💌'
    },
    {
        keywords: ['ojos', 'sonrisa', 'lengua', 'carita', 'cara', 'que destaca de su cara'],
        answer: 'Lo que más me llama la atención de tu carita son tus ojos grandes y tu sonrisa. Y cuando sacas la lengua, me parece muy tierna esa puntita larga. 😊'
    },
    {
        keywords: ['rogar', 'rueguen', 'consentida', 'consentir', 'detalles a mano', 'flores'],
        answer: 'Sé que te gusta que te consientan, que te den detalles hechos a mano, flores y que te demuestren cuánto les importas. Y nunca tienes que aceptar menos que respeto y buen trato. 🌷'
    },
    {
        keywords: ['dormir', 'sueno', 'sueño'],
        answer: 'Te gusta dormir y descansar. 😴'
    },
    {
        keywords: ['carta', 'cartas', 'hecha a mano', 'escrita a mano'],
        answer: 'Te encantan las cartas hechas a mano porque llevan tiempo, dedicación y sentimientos. 💌'
    },
    {
        keywords: ['dios', 'biblia', 'fe', 'cantares', 'oracion', 'oración'],
        answer: 'Admiro tu fe y la confianza que tienes en Dios. Sé que te gusta leer la Biblia, especialmente Cantares, y compartir sobre su palabra. 🙏'
    },
    {
        keywords: ['preocupen', 'pendiente', 'pregunten como estoy', 'pregunten como estas', 'interes', 'interés'],
        answer: 'Sé que te gusta que se preocupen por ti, estén pendientes de cómo estás y muestren interés por tus cosas. Quiero escucharte y preguntarte cómo te sientes. ♡'
    },
    {
        keywords: ['que merezco', 'mereces', 'que buscas en un chico', 'chico adecuado', 'respeto'],
        answer: 'Mereces que te quieran sinceramente, te respeten, te cuiden y valoren quién eres. Espero poder demostrártelo con mis acciones y respetar siempre tu fe. ♡'
    }
];

function getAnswer(question) {
    const normalized = normalizeQuestion(question);
    const match = questionAnswers.find(({ keywords }) =>
        keywords.some(keyword => normalized.includes(normalizeQuestion(keyword)))
    );

    return match
        ? match.answer
        : 'Todavía no tengo ese dato sobre ti. Puedes preguntarme por tus gustos, música, pasatiempos, talentos, fe o metas. ♡';
}

const PHOTO_DATABASE_NAME = 'yaritza-recuerdos';
const PHOTO_STORE_NAME = 'photos';
let photoDatabasePromise;

function openPhotoDatabase() {
    if (!('indexedDB' in window)) {
        return Promise.reject(new Error('Este navegador no permite guardar fotos localmente.'));
    }
    if (photoDatabasePromise) return photoDatabasePromise;

    photoDatabasePromise = new Promise((resolve, reject) => {
        const request = indexedDB.open(PHOTO_DATABASE_NAME, 1);
        request.onupgradeneeded = () => {
            const database = request.result;
            if (!database.objectStoreNames.contains(PHOTO_STORE_NAME)) {
                database.createObjectStore(PHOTO_STORE_NAME, { keyPath: 'id' });
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error('No se pudo abrir el almacenamiento de fotos.'));
        request.onblocked = () => reject(new Error('El almacenamiento está ocupado. Cierra otras pestañas de esta página e inténtalo de nuevo.'));
    });

    return photoDatabasePromise;
}

function getSavedPhoto(key) {
    return openPhotoDatabase().then(database => new Promise((resolve, reject) => {
        const transaction = database.transaction(PHOTO_STORE_NAME, 'readonly');
        const request = transaction.objectStore(PHOTO_STORE_NAME).get(key);
        request.onsuccess = () => resolve(request.result?.blob || null);
        request.onerror = () => reject(request.error || new Error('No se pudo recuperar la foto guardada.'));
    }));
}

function savePhoto(key, blob) {
    return openPhotoDatabase().then(database => new Promise((resolve, reject) => {
        const transaction = database.transaction(PHOTO_STORE_NAME, 'readwrite');
        transaction.objectStore(PHOTO_STORE_NAME).put({ id: key, blob });
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error || new Error('No se pudo guardar la foto.'));
        transaction.onabort = () => reject(transaction.error || new Error('Se canceló el guardado de la foto.'));
    }));
}

async function showSavedPhoto(slot, key) {
    const status = slot.querySelector('[data-photo-status]');
    try {
        const blob = await getSavedPhoto(key);
        if (!blob || !slot.isConnected) return;
        const preview = slot.querySelector('[data-photo-preview]');
        if (!preview) return;
        preview.src = URL.createObjectURL(blob);
        preview.hidden = false;
        if (status) status.textContent = 'Foto guardada. Toca para cambiarla.';
    } catch (error) {
        if (status) status.textContent = `No se pudo cargar la foto: ${error.message}`;
    }
}

async function saveAndShowPhoto(slot, file) {
    if (!file) return;
    const status = slot.querySelector('[data-photo-status]');
    if (!file.type.startsWith('image/')) {
        if (status) status.textContent = 'Elige un archivo de imagen para esta foto.';
        return;
    }

    const key = slot.querySelector('[data-photo-input]')?.dataset.photoKey;
    const preview = slot.querySelector('[data-photo-preview]');
    if (!key || !preview) {
        if (status) status.textContent = 'Este espacio de foto no está configurado correctamente.';
        return;
    }

    if (status) status.textContent = 'Guardando foto…';
    try {
        await savePhoto(key, file);
        preview.src = URL.createObjectURL(file);
        preview.hidden = false;
        if (status) status.textContent = 'Foto guardada en este dispositivo.';
    } catch (error) {
        if (status) status.textContent = `No se pudo guardar: ${error.message}`;
    }
}

function setupPhotoSlots(container = document) {
    container.querySelectorAll('[data-photo-input]').forEach(input => {
        const slot = input.closest('.photo-slot, .memory-photo-slot');
        const key = input.dataset.photoKey;
        if (!slot || !key || input.dataset.photoReady) return;
        input.dataset.photoReady = 'true';

        if (!slot.hasAttribute('tabindex')) slot.setAttribute('tabindex', '0');
        showSavedPhoto(slot, key);

        input.addEventListener('change', () => {
            saveAndShowPhoto(slot, input.files && input.files[0]);
            input.value = '';
        });

        slot.addEventListener('dragover', event => {
            event.preventDefault();
            slot.classList.add('photo-slot-dragging');
        });
        slot.addEventListener('dragleave', () => slot.classList.remove('photo-slot-dragging'));
        slot.addEventListener('drop', event => {
            event.preventDefault();
            slot.classList.remove('photo-slot-dragging');
            saveAndShowPhoto(slot, event.dataTransfer && event.dataTransfer.files[0]);
        });
        slot.addEventListener('paste', event => {
            const item = Array.from(event.clipboardData?.items || [])
                .find(entry => entry.kind === 'file' && entry.type.startsWith('image/'));
            if (!item) return;
            event.preventDefault();
            saveAndShowPhoto(slot, item.getAsFile());
        });
    });
}

setupPhotoSlots();

document.addEventListener('paste', event => {
    if (document.activeElement?.closest?.('.photo-slot, .memory-photo-slot') || event.defaultPrevented) return;
    const imageItem = Array.from(event.clipboardData?.items || [])
        .find(entry => entry.kind === 'file' && entry.type.startsWith('image/'));
    const firstSlot = document.querySelector('.photo-slot, .memory-photo-slot');
    if (!imageItem || !firstSlot) return;
    event.preventDefault();
    saveAndShowPhoto(firstSlot, imageItem.getAsFile());
});

function addChatMessage(text, sender) {
    const message = document.createElement('p');
    message.className = `chat-message ${sender}-message`;
    message.textContent = text;
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (chatForm && chatInput && chatMessages) {
    chatForm.addEventListener('submit', event => {
        event.preventDefault();
        const question = chatInput.value.trim();
        if (!question) return;

        addChatMessage(question, 'user');
        addChatMessage(getAnswer(question), 'assistant');
        chatForm.reset();
        chatInput.focus();
    });

    document.querySelectorAll('.suggestion-chip').forEach(button => {
        button.addEventListener('click', () => {
            chatInput.value = button.textContent.trim();
            chatForm.requestSubmit();
        });
    });
}

// ===== MENSAJE EN CONSOLA =====
console.log('♡ Para Yaritza, mi chica favorita ♡');
console.log('Te amo 3,000,000 de veces — Jesús');
console.log('🦄 ✦ ✧ ✦ 🦄');