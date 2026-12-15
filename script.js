
/* =========================================
   PORTFOLIO YANIS LAABANY
   CYBER TERMINAL INTERACTIF
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const root = document.documentElement;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const sourisPrecise = window.matchMedia(
        "(pointer: fine)"
    ).matches;


    /* =====================================
       MASQUER LES IMAGES MANQUANTES
    ===================================== */

    function masquerImage(image) {

        image.classList.add("image-manquante");

        const parent = image.parentElement;

        if (
            parent &&
            parent.matches("a") &&
            parent.children.length === 1 &&
            !parent.textContent.trim()
        ) {
            parent.hidden = true;
        }

        const photo = image.closest(".hero-photo");

        if (photo) {

            photo.hidden = true;

            const droite = photo.closest(".hero-droite");

            if (
                droite &&
                Array.from(droite.children).every(
                    element => element.hidden
                )
            ) {

                droite.hidden = true;

                const hero = droite.closest(".hero");

                if (hero) {
                    hero.classList.add("sans-image");
                }
            }
        }

        const bloc = image.closest(
            ".presentation, .etape-projet"
        );

        if (
            bloc &&
            !bloc.querySelector(
                "img:not(.image-manquante)"
            )
        ) {
            bloc.classList.add("sans-image");
        }

    }


    document.querySelectorAll("img").forEach(image => {

        image.addEventListener("error", () => {
            masquerImage(image);
        });

        if (
            !image.getAttribute("src") ||
            (image.complete && image.naturalWidth === 0)
        ) {
            masquerImage(image);
        }

    });


    /* =====================================
       CREATION DU FOND TERMINAL
    ===================================== */

    const canvas = document.createElement("canvas");

    canvas.id = "terminal-background";

    canvas.setAttribute("aria-hidden", "true");

    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");


    /* =====================================
       PARAMETRES DE L'ANIMATION
    ===================================== */

    const configuration = {

        vitesse: 8,

        rayonSouris: 260,

        luminositeFond: 0.07,

        luminositeSouris: 0.65,

        fluidite: 0.065,

        tailleTexte: 12,

        hauteurLigne: 27,

        largeurColonne: 340

    };


    /* =====================================
       COMMANDES INFORMATIQUES DECORATIVES
    ===================================== */

    const commandes = [

        "root@debian:~$ whoami",

        "yanis@portfolio:~$ ls -la",

        "sudo apt update",

        "sudo apt upgrade",

        "ip addr show",

        "ip route show",

        "ping -c 4 192.168.1.1",

        "systemctl status apache2",

        "systemctl status mariadb",

        "ssh admin@192.168.1.10",

        "[ OK ] Network initialized",

        "[ OK ] Apache service running",

        "[ OK ] Database connected",

        "[INFO] DHCP lease acquired",

        "[INFO] DNS resolution successful",

        "eth0: link is up",

        "IPv4: 192.168.1.10/24",

        "Gateway: 192.168.1.254",

        "TCP/IP :: CONNECTED",

        "DNS :: ACTIVE",

        "DHCP :: RUNNING",

        "SSH :: PORT 22",

        "HTTPS :: PORT 443",

        "GET /glpi HTTP/1.1",

        "HTTP/1.1 200 OK",

        "SELECT * FROM inventory;",

        "SHOW DATABASES;",

        "USE glpi;",

        "chmod 755 /var/www/html",

        "cd /var/www/html/glpi",

        "sudo systemctl restart apache2",

        "journalctl -xe",

        "df -h",

        "free -m",

        "uname -a",

        "Linux Debian x86_64",

        "VirtualBox :: VM RUNNING",

        "GLPI :: SYSTEM ONLINE",

        "Firewall :: ACTIVE",

        "Backup :: COMPLETED",

        "Connection established...",

        "Authentication successful",

        "Monitoring network traffic...",

        "Initializing system...",

        "01001101 10110010 01100101",

        "0xFF 0xA4 0xB8 0x00",

        "const system = 'online';",

        "function connect() {",

        "    return network.status;",

        "}",

        "console.log('System ready');",

        "<html lang='fr'>",

        "PORTFOLIO // BTS SIO SISR",

        "SYSTEMS AND NETWORKS",

        "CYBERSECURITY :: ENABLED"

    ];


    /* =====================================
       VARIABLES
    ===================================== */

    let largeur = window.innerWidth;
    let hauteur = window.innerHeight;

    let mouseX = largeur / 2;
    let mouseY = hauteur / 2;

    let positionX = mouseX;
    let positionY = mouseY;

    let sourisActive = false;

    let intensite = 0;

    let decalage = 0;

    let tempsPrecedent = null;


    /* =====================================
       REDIMENSIONNEMENT DU CANVAS
    ===================================== */

    function redimensionner() {

        largeur = window.innerWidth;

        hauteur = window.innerHeight;

        const ratio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = largeur * ratio;

        canvas.height = hauteur * ratio;

        if (ctx) {

            ctx.setTransform(
                ratio, 0,
                0, ratio,
                0, 0
            );

            if (reducedMotion) {
                animer(0);
            }
        }

    }


    /* =====================================
       DETECTION DE LA SOURIS
    ===================================== */

    if (sourisPrecise && !reducedMotion) {

        document.addEventListener(
            "pointermove",
            event => {

                mouseX = event.clientX;

                mouseY = event.clientY;

                sourisActive = true;

            }
        );

        root.addEventListener(
            "pointerleave",
            () => {

                sourisActive = false;

            }
        );

        window.addEventListener(
            "blur",
            () => {

                sourisActive = false;

            }
        );

    }


    /* =====================================
       HALO LUMINEUX
    ===================================== */

    function dessinerHalo(x, y, rayon, couleur) {

        const gradient = ctx.createRadialGradient(

            x, y, 0,

            x, y, rayon

        );

        gradient.addColorStop(0, couleur);

        gradient.addColorStop(1, "transparent");

        ctx.fillStyle = gradient;

        ctx.fillRect(
            0, 0,
            largeur, hauteur
        );

    }


    /* =====================================
       ANIMATION PRINCIPALE
    ===================================== */

    function animer(temps) {

        if (!ctx) {
            return;
        }

        const delta = tempsPrecedent === null

            ? 0

            : Math.min(
                (temps - tempsPrecedent) / 1000,
                0.05
            );

        tempsPrecedent = temps;

        const t = temps / 1000;


        /* NETTOYAGE DU FOND */

        ctx.clearRect(
            0, 0,
            largeur, hauteur
        );


        /* SUIVI FLUIDE DE LA SOURIS */

        positionX += (
            mouseX - positionX
        ) * configuration.fluidite;

        positionY += (
            mouseY - positionY
        ) * configuration.fluidite;


        /* APPARITION PROGRESSIVE DU HALO */

        const cible = sourisActive ? 1 : 0;

        intensite += (
            cible - intensite
        ) * 0.05;


        /* AMBIANCE VIOLETTE */

        dessinerHalo(

            largeur * 0.15,

            hauteur * 0.25,

            550,

            "rgba(120,100,189,0.10)"

        );


        /* AMBIANCE BLEUE */

        dessinerHalo(

            largeur * 0.85,

            hauteur * 0.75,

            500,

            "rgba(85,130,190,0.09)"

        );


        /* HALO INTERACTIF */

        dessinerHalo(

            positionX,

            positionY,

            configuration.rayonSouris + 70,

            `rgba(140,130,210,${0.13 * intensite})`

        );


        /* =================================
           DEFILEMENT DU CODE
        ================================= */

        if (!reducedMotion) {

            decalage +=
                configuration.vitesse * delta;

        }

        const hauteurLigne =
            configuration.hauteurLigne;

        const largeurColonne =
            configuration.largeurColonne;

        const nombreColonnes = Math.ceil(
            largeur / largeurColonne
        );

        const nombreLignes = Math.ceil(
            hauteur / hauteurLigne
        ) + 2;

        const ligneActuelle = Math.floor(
            decalage / hauteurLigne
        );

        const mouvement =
            decalage % hauteurLigne;


        /* POLICE INFORMATIQUE */

        ctx.font =
            configuration.tailleTexte +
            "px Consolas, monospace";

        ctx.textBaseline = "middle";

        const largeurCaractere =
            ctx.measureText("M").width;


        /* =================================
           AFFICHAGE DES COLONNES
        ================================= */

        for (
            let colonne = 0;
            colonne < nombreColonnes;
            colonne++
        ) {

            for (
                let ligne = -1;
                ligne < nombreLignes;
                ligne++
            ) {

                const x =
                    colonne * largeurColonne + 20;

                const y =
                    ligne * hauteurLigne + mouvement;


                /* CHOIX DE LA COMMANDE */

                let index = (

                    ligne +
                    colonne * 11 -
                    ligneActuelle

                ) % commandes.length;

                if (index < 0) {

                    index += commandes.length;

                }

                const texte = commandes[index];


                /* =========================
                   REVELATION DU TEXTE
                ========================= */

                for (
                    let i = 0;
                    i < texte.length;
                    i++
                ) {

                    const caractereX =
                        x + i * largeurCaractere;

                    const dx =
                        caractereX - positionX;

                    const dy =
                        y - positionY;

                    const distanceCarree =
                        dx * dx + dy * dy;


                    /* EFFET LAMPE TORCHE */

                    const influence = Math.exp(

                        -distanceCarree /

                        (
                            configuration.rayonSouris *
                            configuration.rayonSouris *
                            0.45
                        )

                    );


                    /* LUMINOSITE DU TEXTE */

                    const opacite = Math.min(

                        0.85,

                        configuration.luminositeFond +

                        influence *
                        configuration.luminositeSouris *
                        intensite

                    );


                    /* ALTERNANCE BLEU ET VIOLET */

                    if (colonne % 2 === 0) {

                        ctx.fillStyle =
                            `rgba(133,185,232,${opacite})`;

                    } else {

                        ctx.fillStyle =
                            `rgba(176,160,235,${opacite})`;

                    }


                    /* AFFICHAGE DU CARACTERE */

                    ctx.fillText(

                        texte[i],

                        caractereX,

                        y

                    );

                }

            }

        }


        /* =================================
           LIGNE DE BALAYAGE DISCRETE
        ================================= */

        if (!reducedMotion) {

            const scanY =
                (t * 35) % (hauteur + 200) - 100;

            const scan = ctx.createLinearGradient(

                0, scanY - 40,

                0, scanY + 40

            );

            scan.addColorStop(
                0,
                "transparent"
            );

            scan.addColorStop(
                0.5,
                "rgba(133,185,232,0.025)"
            );

            scan.addColorStop(
                1,
                "transparent"
            );

            ctx.fillStyle = scan;

            ctx.fillRect(

                0,

                scanY - 40,

                largeur,

                80

            );

        }


        /* =================================
           BOUCLE D'ANIMATION
        ================================= */

        if (!reducedMotion) {

            requestAnimationFrame(animer);

        }

    }


    /* LANCEMENT DU FOND */

    window.addEventListener(
        "resize",
        redimensionner
    );

    redimensionner();

    if (ctx && !reducedMotion) {

        requestAnimationFrame(animer);

    }


    /* =====================================
       REFLETS INTERACTIFS SUR LES CARTES
    ===================================== */

    if (sourisPrecise && !reducedMotion) {

        const cartes = document.querySelectorAll(

            ".carte, " +

            ".bloc-projet, " +

            ".etape-projet, " +

            ".terminal, " +

            ".projet-entete"

        );

        cartes.forEach(carte => {

            carte.addEventListener(

                "pointermove",

                event => {

                    const rect =
                        carte.getBoundingClientRect();

                    const x =
                        event.clientX - rect.left;

                    const y =
                        event.clientY - rect.top;

                    carte.style.setProperty(
                        "--cx",
                        x + "px"
                    );

                    carte.style.setProperty(
                        "--cy",
                        y + "px"
                    );

                }

            );

        });

    }


    /* =====================================
       APPARITION AU DEFILEMENT
    ===================================== */

    if (
        "IntersectionObserver" in window &&
        !reducedMotion
    ) {

        root.classList.add("js-animations");

        const elements = document.querySelectorAll(

            ".apparition, " +

            ".carte, " +

            ".timeline-item, " +

            ".etape-projet, " +

            ".presentation, " +

            ".section .titre"

        );

        const observateur = new IntersectionObserver(

            entrees => {

                entrees.forEach(entree => {

                    if (entree.isIntersecting) {

                        entree.target.classList.add(
                            "visible"
                        );

                        observateur.unobserve(
                            entree.target
                        );

                    }

                });

            },

            {
                threshold: 0.02
            }

        );

        elements.forEach(element => {

            element.classList.add("apparition");

            observateur.observe(element);

        });

    } else {

        document.querySelectorAll(".apparition")
            .forEach(element => {

                element.classList.add("visible");

            });

    }


    /* =====================================
       MENU MOBILE
    ===================================== */

    const menuBtn = document.getElementById(
        "menu-btn"
    );

    const menu = document.getElementById(
        "menu"
    );

    if (menuBtn && menu) {

        menuBtn.addEventListener("click", () => {

            const ouvert =
                menu.classList.toggle("active");

            menuBtn.setAttribute(
                "aria-expanded",
                ouvert
            );

        });

        menu.querySelectorAll("a").forEach(lien => {

            lien.addEventListener("click", () => {

                menu.classList.remove("active");

                menuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    /* =====================================
       BOUTON RETOUR EN HAUT
    ===================================== */

    const retourHaut = document.getElementById(
        "retour-haut"
    );

    if (retourHaut) {

        function afficherRetour() {

            retourHaut.classList.toggle(

                "visible",

                window.scrollY > 400

            );

        }

        window.addEventListener(

            "scroll",

            afficherRetour,

            { passive: true }

        );

        afficherRetour();

        retourHaut.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: reducedMotion
                    ? "auto"
                    : "smooth"

            });

        });

    }


    /* =====================================
       NAVIGATION ACTIVE
    ===================================== */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const liens = document.querySelectorAll(
        '#menu a[href^="#"]'
    );

    function navigationActive() {

        let sectionActive = "";

        sections.forEach(section => {

            if (
                section.getBoundingClientRect().top
                <= 150
            ) {

                sectionActive = section.id;

            }

        });

        liens.forEach(lien => {

            lien.classList.toggle(

                "active",

                lien.getAttribute("href") ===
                "#" + sectionActive

            );

        });

    }

    window.addEventListener(

        "scroll",

        navigationActive,

        { passive: true }

    );

    navigationActive();


    /* =====================================
       ANNEE AUTOMATIQUE
    ===================================== */

    const annee = document.getElementById(
        "annee"
    );

    if (annee) {

        annee.textContent =
            new Date().getFullYear();

    }


    /* SYSTEME PRET */

    console.log(
        "[ OK ] CYBER TERMINAL ONLINE"
    );

    console.log(
        "[ OK ] PORTFOLIO YANIS LAABANY"
    );

});
