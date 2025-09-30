import { useRef, useState } from "react"
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  Dimensions,
  FlatList,
  ScrollView,
  Modal,
  Switch,
} from "react-native"
import Ionicons from "@expo/vector-icons/Ionicons"
import { SafeAreaView } from "react-native-safe-area-context"
import useHomeData from '../../hooks/home';
import { useAuth } from '../../context/authContext'; // Adicione este import
import chatsData from '../../Jsons/escamboonline-a3a20-default-rtdb-export.json';

const { width } = Dimensions.get("window")

function getConditionInfo(status) {
  switch (status) {
    case "Ótimo":
      return {
        backgroundColor: "#E8F5E8",
        color: "#2E7D32",
        icon: "star",
        explanation:
          "Produto em excelente estado, praticamente novo, sem sinais de uso aparentes. Funciona perfeitamente e mantém todas as características originais.",
      }
    case "Bom":
      return {
        backgroundColor: "#E3F2FD",
        color: "#1565C0",
        icon: "thumbs-up",
        explanation:
          "Produto em bom estado geral, com pequenos sinais de uso normal. Funciona corretamente e mantém boa aparência e desempenho.",
      }
    case "Regular":
      return {
        backgroundColor: "#FFF3E0",
        color: "#E65100",
        icon: "warning",
        explanation:
          "Produto apresenta sinais visíveis de uso, mas ainda funciona adequadamente. Pode ter pequenos defeitos estéticos que não afetam o funcionamento.",
      }
    default:
      return {
        backgroundColor: "#FFEBEE",
        color: "#C62828",
        icon: "alert-circle",
        explanation:
          "Produto com sinais significativos de uso ou pequenos defeitos. Funciona, mas pode necessitar de reparos ou apresentar limitações.",
      }
  }
}

/** ─── Função Auxiliar: cores por status ───────────────────────── */
function statusColors(status) {
  switch (status) {
    case "Ótimo": return { backgroundColor: "cyan", color: "black" }
    case "Bom": return { backgroundColor: "green", color: "white" }
    case "Regular": return { backgroundColor: "yellow", color: "black" }
    default: return { backgroundColor: "red", color: "white" }
  }
}

function getCategoryIcon(category) {
  const categoryMap = {
    Eletrônicos: "phone-portrait",
    Tecnologia: "laptop",
    Esporte: "fitness",
    Lazer: "game-controller",
    Móveis: "home",
    Casa: "home-outline",
    Veículos: "car",
    Eletrodomésticos: "tv",
    Utilidades: "construct",
  }
  return categoryMap[category] || "pricetag"
}

/** ─── Componente Principal: Tela de Detalhes ──────────────────── */
export default function DetalhesItem({ navigation, route }) {

  const scrollRef = useRef(null)
  const { itemId } = route.params
  const { items, loading } = useHomeData();
  const { user } = useAuth(); // Pega o usuário logado

  // Busca o item pelo id
  const item = items.find((i) => i.id == itemId);

  // Busca os itens do usuário logado
  const userItems = items.filter(i => i.usuarioId === user?.uid);

  // States
  const [offerModalVisible, setOfferModalVisible] = useState(false)
  const [selectedItems, setSelectedItems] = useState({})
  const [addExtraMoney, setAddExtraMoney] = useState(false)
  const [extraMoneyValue, setExtraMoneyValue] = useState("0")
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const usuario = item?.owner;
  const cores = statusColors(item?.status)
  const conditionInfo = getConditionInfo(item?.status)

  const enhancedItem = {
    ...item,
    year: 2022,
    city: "São Paulo",
    category: Array.isArray(item?.categoria) ? item?.categoria[0] : item?.categoria || "Geral",
  }

  const propostasDoProduto = Object.values(chatsData.chats || []).filter(
    chat => String(chat.id_item) === String(item?.id)
  );

  const goToImage = (i) => {
    setCurrentImageIndex(i)
    scrollRef.current?.scrollTo({ x: width * i, animated: true })
  }

  const toggleItemSelection = (itemId) => {
    setSelectedItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }))
  }

  const hasSelectedItems = () => {
    return Object.values(selectedItems).some((value) => value === true)
  }

  const sendOffer = () => {
    setOfferModalVisible(false)
    setShowConfirmation(true)
    setTimeout(() => {
      setShowConfirmation(false)
      setSelectedItems({})
      setAddExtraMoney(false)
      setExtraMoneyValue("0")
    }, 3000)
  }

  if (!item) return null
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* ─── Seção: Top Bar (Voltar, Buscar, Compartilhar, Notif) ─ */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={32} color="#333" />
        </TouchableOpacity>
        <View style={styles.topIcons}>
          <TouchableOpacity style={styles.iconBtn}><Ionicons name="search" size={28} color="#333" /></TouchableOpacity>
          {/* <TouchableOpacity style={styles.iconBtn}><Ionicons name="share-social" size={28} color="#333" /></TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('UserPerfil')}>
            <Ionicons name="notifications-outline" size={28} color="#333" />
            <View style={styles.badge}><Text style={styles.badgeText}>1</Text></View>
          </TouchableOpacity> */}
        </View>
      </View>


      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* ─── CARROSSEL PRINCIPAL + THUMBNAILS ───────── */}
        <View>
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            style={styles.mainCarousel}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / width)
              setCurrentImageIndex(index)
            }}
          >
            {item.imagens.map((uri, i) => (
              <Image key={i} source={{ uri }} style={styles.image} />
            ))}
          </ScrollView>

          {/* thumbs */}
          <FlatList
            data={item.imagens}
            keyExtractor={(uri, index) => index.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.thumbsContainer}
            renderItem={({ item: uri, index }) => (
              <TouchableOpacity onPress={() => goToImage(index)}>
                <Image
                  source={{ uri }}
                  style={[styles.thumb, currentImageIndex === index ? styles.activeThumb : null]}
                />
              </TouchableOpacity>
            )}
          />
        </View>

        {/* ─── INFORMAÇÕES DO ITEM ────────────────────── */}
        <Text style={styles.nome}>{item.nome}</Text>

        <View style={styles.row}>
          <Text style={[styles.status, cores]}>{item.status}</Text>
          <Text style={styles.valor}>
            Valor sugerido:{"\n"}R$ {Number(item.valor).toFixed(2)}
          </Text>
        </View>

        {/* ─── PROPOSTAS VIGENTES ─────────────────────── */}
        {propostasDoProduto.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Propostas vigentes:</Text>
            <FlatList
              style={{ height: 120 }}
              data={propostasDoProduto}
              horizontal
              keyExtractor={(p) => String(p.id_chat || p.id || Math.random())}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20 }}
              renderItem={({ item: p }) => {
                // Busca o ofertante pelo id_usuario
                const ofertante = typeof chat.id_usuario === 'string'
                  ? chatsData.usuarios?.[chat.id_usuario]
                  : null;

                // Busca os itens ofertados (se tiver esse campo, adapte conforme seu modelo)
                const ofertas = chat.id_itemUR
                  ? [items.find(i => String(i.id) === String(chat.id_itemUR))].filter(Boolean)
                  : [];

                return (
                  <View style={styles.proposalCard}>
                    {ofertante && (
                      <TouchableOpacity
                        style={styles.proposalAvatar}
                        onPress={() => navigation.navigate("PerfilX", { userId: ofertante.id_usuario })}
                      >
                        <Image source={{ uri: ofertante.photoURL || ofertante.image }} style={styles.proposalAvatarImage} />
                      </TouchableOpacity>
                    )}

                    {/* Conteúdo do card */}
                    {ofertas.length === 1 && (
                      <TouchableOpacity
                        style={styles.fullItem}
                        onPress={() => navigation.navigate("Product", { itemId: ofertas[0].id })}
                      >
                        <Image source={{ uri: ofertas[0].imagens[0] }} style={styles.fullImage} />
                      </TouchableOpacity>
                    )}
                    {/* Adapte para múltiplos itens se necessário */}
                  </View>
                );
              }}
            />
          </>
        )}

        {/* ─── BOTÃO PRINCIPAL ────────────────────────── */}
        <TouchableOpacity style={styles.offerBtn} onPress={() => setOfferModalVisible(true)}>
          <Text style={styles.offerText}>Ofertar!</Text>
        </TouchableOpacity>
        <View style={styles.metaInfoContainer}>
          {/* Mostra todas as categorias do produto, se houver mais de uma */}
          {(Array.isArray(item.categoria) ? item.categoria : [item.categoria || "Geral"]).map((cat, idx) => (
            <View style={styles.metaItem} key={idx}>
              <Ionicons name={getCategoryIcon(cat)} size={16} color="#666" />
              <Text style={styles.metaText}>{cat}</Text>
            </View>
          ))}
        </View>
        <View style={styles.conditionSection}>
          <Text style={styles.sectionTitle}>Estado do produto</Text>
          <View style={[styles.conditionCard, { backgroundColor: conditionInfo.backgroundColor }]}>
            <View style={styles.conditionHeader}>
              <Ionicons name={conditionInfo.icon} size={20} color={conditionInfo.color} />
              <Text style={[styles.conditionStatus, { color: conditionInfo.color }]}>{item.status}</Text>
            </View>
            <Text style={styles.conditionExplanation}>{conditionInfo.explanation}</Text>
          </View>
        </View>

        {/* ─── DADOS DO VENDEDOR ───────────────────────── */}
        {usuario && (
          <View style={styles.sellerCard}>
            <Text style={styles.sectionTitlee}>Vendedor</Text>
            <View style={styles.sellerInfo}>
              <Image
                source={
                  usuario?.image
                    ? { uri: usuario.image }
                    : require("../../assets/escamboHead.png")
                }
                style={styles.sellerAvatar}
              />
              <View style={styles.sellerDetails}>
                <Text style={styles.sellerName}>{usuario.nickname}</Text>
                <View style={styles.sellerMeta}>
                  <Ionicons name="location" size={16} color="#666" />
                  <Text style={styles.sellerLocation}>{enhancedItem.city}</Text>
                </View>
                <View style={styles.sellerStats}>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>4.8</Text>
                    <Text style={styles.statLabel}>Avaliação</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>127</Text>
                    <Text style={styles.statLabel}>Trocas</Text>
                  </View>
                </View>
              </View>

            </View>
          </View>
        )}

        {/* ─── DESCRIÇÃO ───────────────────────────────── */}
        <Text style={styles.sectionTitle}>Sobre o produto:</Text>
        <Text style={styles.descricao}>{item.descricao}</Text>
      </ScrollView>

      {/* ─── MODAL DE OFERTA ───────────────────────────── */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={offerModalVisible}
        onRequestClose={() => setOfferModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Selecione itens para ofertar</Text>
              <TouchableOpacity onPress={() => setOfferModalVisible(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalItemList}>
              {userItems.length === 0 ? (
                <View style={{ alignItems: 'center', padding: 30 }}>
                  <Text style={{ color: '#888', fontSize: 16, textAlign: 'center' }}>
                    Você não possui itens no seu inventário para ofertar.
                  </Text>
                </View>
              ) : (
                userItems.map((userItem) => (
                  <TouchableOpacity
                    key={userItem.id}
                    style={[styles.modalItem, selectedItems[userItem.id] ? styles.selectedItem : null]}
                    onPress={() => toggleItemSelection(userItem.id)}
                  >
                    <Image source={{ uri: userItem.imagens[0] }} style={styles.modalItemImage} />
                    <View style={styles.modalItemInfo}>
                      <Text style={styles.modalItemName} numberOfLines={2}>
                        {userItem.nome}
                      </Text>
                      <Text style={styles.modalItemValue}>R$ {Number(userItem.valor).toFixed(2)}</Text>
                      <View
                        style={[
                          styles.modalItemStatus,
                          { backgroundColor: getConditionInfo(userItem.status).backgroundColor },
                        ]}
                      >
                        <Text
                          style={[styles.modalItemStatusText, { color: getConditionInfo(userItem.status).textColor }]}
                        >
                          {userItem.status}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.checkboxContainer}>
                      <View style={[styles.checkbox, selectedItems[userItem.id] ? styles.checkboxSelected : null]}>
                        {selectedItems[userItem.id] && <Ionicons name="checkmark" size={18} color="#fff" />}
                      </View>
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </ScrollView>

            <View style={styles.extraMoneySection}>
              <View style={styles.switchRow}>
                <Text style={styles.extraMoneyLabel}>Adicionar dinheiro extra</Text>
                <Switch
                  value={addExtraMoney}
                  onValueChange={setAddExtraMoney}
                  trackColor={{ false: "#767577", true: "#F30051" }}
                  thumbColor="#f4f3f4"
                />
              </View>

              {addExtraMoney && (
                <View style={styles.extraMoneyInput}>
                  <Text style={styles.currencySymbol}>R$</Text>
                  <TextInput
                    style={styles.moneyInput}
                    keyboardType="numeric"
                    value={extraMoneyValue}
                    onChangeText={setExtraMoneyValue}
                    placeholder="0,00"
                  />
                </View>
              )}
            </View>

            <TouchableOpacity
              style={[styles.sendOfferBtn, !hasSelectedItems() ? styles.disabledBtn : null]}
              disabled={!hasSelectedItems()}
              onPress={sendOffer}
            >
              <Text style={styles.sendOfferText}>Enviar oferta</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {showConfirmation && (
        <View style={styles.confirmationOverlay}>
          <View style={styles.confirmationBox}>
            <Ionicons name="checkmark-circle" size={60} color="#4CAF50" />
            <Text style={styles.confirmationTitle}>Proposta enviada!</Text>
            <Text style={styles.confirmationText}>Você pode conversar com o dono do produto na tela de contatos.</Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "white" },
  container: { paddingBottom: 30 },
  // ─── BOTÕES SUPERIORES ─────────────────────────
  topBar: { flexDirection: "row", alignItems: "center", padding: 10, borderBottomWidth: 1, borderColor: "#ddd" },
  topIcons: { flexDirection: "row", marginLeft: "auto" },
  iconBtn: { marginHorizontal: 8 },
  badge: { position: "absolute", top: -4, right: -4, backgroundColor: "red", borderRadius: 6, width: 12, height: 12, justifyContent: "center", alignItems: "center" },
  badgeText: { color: "#fff", fontSize: 8 },

  // CARROSSEL
  mainCarousel: {
    width,
    height: width * 0.7,
    backgroundColor: "#f0f0f0",
    elevation: 60,
    borderBottomRightRadius: 22,
    borderBottomLeftRadius: 22,
  },
  image: {
    width,
    height: width * 0.7,
    resizeMode: "contain",
  },
  thumbsContainer: {
    flexDirection: "row",
    paddingLeft: 20,
    paddingRight: 10,
    marginTop: 10,
  },
  thumb: {
    width: (width - 60) / 4,
    height: (width - 60) / 4,
    borderRadius: 12,
    marginRight: 10,
  },
  activeThumb: {
    borderWidth: 3,
    borderColor: "gray",
  },

  // DETALHES
  nome: { fontSize: 20, fontWeight: "bold", marginHorizontal: 20, marginTop: 15 },

  // Integrated Meta Info
  metaInfoContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginHorizontal: 20,
    marginTop: 10,
    paddingVertical: 8,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },

  row: { flexDirection: "row", alignItems: "center", marginHorizontal: 20, marginTop: 10 },
  status: {
    fontSize: 14,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  valor: { fontSize: 14, color: "black", marginLeft: 15 },

  conditionSection: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  sectionTitlee: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 10,
  },
  conditionCard: {
    marginHorizontal: 20,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  conditionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    gap: 6,
  },
  conditionStatus: {
    fontSize: 16,
    fontWeight: "bold",
  },
  conditionExplanation: {
    fontSize: 13,
    color: "#555",
    lineHeight: 18,
  },

  // Card todo clicável por pedaço
  proposalCard: {
    width: 140,
    height: 100,
    marginRight: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#eee",
    elevation: 7,
    overflow: "hidden",
  },
  // Avatar no canto (sempre visível)
  proposalAvatar: {
    position: "absolute",
    bottom: 4,
    left: 4,
    zIndex: 2,
  },
  proposalAvatarImage: {
    width: 40,
    height: 40,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: "#1F1F21",
  },

  // ─── Layout 1 item ─────────────────────────
  fullItem: {
    flex: 1,
  },
  fullImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  // ─── Layout 2 items ─────────────────────────
  split2: {
    flex: 1,
    flexDirection: "row",
  },
  split2Item: {
    flex: 1,
    height: "100%",
  },
  split2Image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  // ─── Layout 3+ items (1 grande + 2 empilhados) ─
  split3: {
    flex: 1,
    flexDirection: "row",
  },
  leftLarge: {
    flex: 1,
    height: "100%",
  },
  split3LargeImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  rightStack: {
    width: "50%",
  },
  rightStackItem: {
    width: "100%",
    height: "50%",
  },
  split3SmallImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  // Overlay +N na parte de baixo à direita
  moreOverlay: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: "100%",
    height: "50%",
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  moreText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },

  // BOTÕES
  offerBtn: {
    backgroundColor: "#F30051",
    marginHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    paddingVertical: 10,
    marginTop: 20,
  },
  offerText: { color: "#fff", fontWeight: "bold", fontSize: 20 },
  watchBtn: {
    borderWidth: 4,
    borderColor: "#777",
    marginHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    paddingVertical: 10,
    marginTop: 10,
  },
  watchText: {
    color: "#777",
    fontSize: 16,
    fontWeight: "bold",
  },

  // USUÁRIO
  sellerCard: {
    backgroundColor: "#fff",
    marginBottom: 10,
    padding: 20,
  },
  sellerInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  sellerAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  sellerDetails: {
    flex: 1,
  },
  sellerName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 0,
  },
  sellerMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 4,
  },
  sellerLocation: {
    fontSize: 14,
    color: "#666",
  },
  sellerStats: {
    flexDirection: "row",
    gap: 20,
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
  },
  contactButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#F30051",
    justifyContent: "center",
    alignItems: "center",
  },

  // DESCRIÇÃO
  descricao: { fontSize: 16, color: "#555", lineHeight: 24, marginHorizontal: 20, marginTop: 10 },

  // MODAL DE OFERTA
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  modalItemList: {
    maxHeight: 400,
  },
  modalItem: {
    flexDirection: "row",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    alignItems: "center",
    borderRadius: 8,
    marginBottom: 8,
  },
  selectedItem: {
    backgroundColor: "rgba(243, 0, 81, 0.1)",
    borderColor: "#F30051",
    borderWidth: 1,
  },
  modalItemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  modalItemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  modalItemName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  modalItemValue: {
    fontSize: 14,
    color: "#F30051",
    fontWeight: "600",
    marginBottom: 6,
  },
  modalItemStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  modalItemStatusText: {
    fontSize: 12,
    fontWeight: "500",
  },
  checkboxContainer: {
    width: 30,
    alignItems: "center",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#F30051",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxSelected: {
    backgroundColor: "#F30051",
  },
  extraMoneySection: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  extraMoneyLabel: {
    fontSize: 16,
    fontWeight: "500",
  },
  extraMoneyInput: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  currencySymbol: {
    fontSize: 18,
    color: "#333",
    marginRight: 5,
  },
  moneyInput: {
    flex: 1,
    fontSize: 18,
    padding: 10,
  },
  sendOfferBtn: {
    backgroundColor: "#F30051",
    borderRadius: 12,
    alignItems: "center",
    paddingVertical: 12,
    marginTop: 20,
  },
  sendOfferText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  disabledBtn: {
    backgroundColor: "#ccc",
  },

  // Confirmation
  confirmationOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  confirmationBox: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    width: "80%",
  },
  confirmationTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 10,
  },
  confirmationText: {
    fontSize: 16,
    textAlign: "center",
    color: "#555",
  },
})
